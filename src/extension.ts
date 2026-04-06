import * as vscode from "vscode";
import { createClient, SupabaseClient, RealtimeChannel } from "@supabase/supabase-js";

const LAUNCHPAD_VIEW_TYPE = "bugRunner.launchpad";
const REVEAL_LAUNCHPAD_ONCE_KEY = "bugRunner.revealedLaunchpadOnce";
const INSTALL_CLIENT_KEY = "bugRunner.installClientId";

let log: vscode.OutputChannel;
/** Last opened Stealth Hunter webview panel (for postMessage from commands). */
let activeGameWebviewPanel: vscode.WebviewPanel | undefined;

let lobbySupabase: SupabaseClient | null = null;
let lobbyChannel: RealtimeChannel | null = null;

function disposeLobbyRealtime(): void {
  if (lobbyChannel && lobbySupabase) {
    void lobbySupabase.removeChannel(lobbyChannel);
  }
  lobbyChannel = null;
  lobbySupabase = null;
}

function safeRandomInstallId(): string {
  try {
    const c = globalThis.crypto?.randomUUID?.();
    if (c) {
      return c;
    }
  } catch {
    /* ignore */
  }
  return `lg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 14)}`;
}

async function getOrCreateInstallClientId(context: vscode.ExtensionContext): Promise<string> {
  let id = context.globalState.get<string>(INSTALL_CLIENT_KEY);
  if (!id || id.length < 8) {
    id = safeRandomInstallId();
    await context.globalState.update(INSTALL_CLIENT_KEY, id);
  }
  return id;
}

async function startLobbyRealtimeIfConfigured(context: vscode.ExtensionContext): Promise<void> {
  disposeLobbyRealtime();
  const cfg = vscode.workspace.getConfiguration("lotgames");
  const url = (cfg.get<string>("supabaseUrl") || "").trim();
  const key = (cfg.get<string>("supabaseAnonKey") || "").trim();
  if (!url || !key) {
    return;
  }
  const installId = await getOrCreateInstallClientId(context);
  try {
    lobbySupabase = createClient(url, key);
    lobbyChannel = lobbySupabase
      .channel(`lotgames-lobby-${installId.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12)}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "lot_games_lobbies" },
        (payload) => {
          const row = payload.new as Record<string, unknown> | null;
          if (!row) {
            return;
          }
          const hid = String(row.host_install_id ?? "");
          if (hid && hid === installId) {
            return;
          }
          const name = String(row.host_display_name || "A pilot").slice(0, 48);
          const room = String(row.room_code || "????").slice(0, 16);
          void vscode.window
            .showInformationMessage(
              `lot-games: ${name} advertised a multiplayer lobby (room ${room}). Open Multiplayer in the game to join.`,
              "Open lot-games"
            )
            .then((choice) => {
              if (choice === "Open lot-games") {
                void vscode.commands.executeCommand("bugRunner.start");
              }
            });
        }
      );
    void lobbyChannel.subscribe();
    log.appendLine("lot-games: Supabase Realtime lobby listener active.");
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    log.appendLine(`lot-games: Supabase Realtime setup failed: ${msg}`);
  }
}

/**
 * Column for the game webview: active editor group when possible, otherwise first column.
 * `ViewColumn.Active` (-1) is unreliable when no editor has focus (welcome page, empty window).
 */
function getGameColumn(): vscode.ViewColumn {
  const col = vscode.window.activeTextEditor?.viewColumn;
  if (col !== undefined && col >= vscode.ViewColumn.One) {
    return col;
  }
  return vscode.ViewColumn.One;
}

/**
 * Activates the extension and registers lot-games commands + sidebar launchpad.
 */
export function activate(context: vscode.ExtensionContext): void {
  log = vscode.window.createOutputChannel("lot-games");
  log.appendLine("lot-games extension activated.");
  context.subscriptions.push(log);

  void startLobbyRealtimeIfConfigured(context);
  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration("lotgames")) {
        void startLobbyRealtimeIfConfigured(context);
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("bugRunner.start", () => {
      void openGamePanel(context);
    }),
    vscode.commands.registerCommand("bugRunner.showLaunchpad", async () => {
      try {
        await vscode.commands.executeCommand("workbench.view.extension.bugRunner");
      } catch {
        vscode.window.showInformationMessage(
          "Open lot-games from the activity bar (icon on the left)."
        );
      }
    }),
    vscode.commands.registerCommand("bugRunner.showLog", () => {
      log.show(true);
    }),
    vscode.commands.registerCommand("bugRunner.notifyWorkComplete", () => {
      if (activeGameWebviewPanel) {
        void activeGameWebviewPanel.webview.postMessage({ type: "lotgames-work-complete" });
      } else {
        void vscode.window.showInformationMessage(
          "Open lot-games first (Start lot-games), then run this command again."
        );
      }
    })
  );

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      LAUNCHPAD_VIEW_TYPE,
      new BugRunnerLaunchpadProvider(context)
    )
  );

  context.subscriptions.push({
    dispose: () => {
      disposeLobbyRealtime();
    },
  });

  void revealLaunchpadOnce(context);
}

export function deactivate(): void {
  disposeLobbyRealtime();
}

class BugRunnerLaunchpadProvider implements vscode.WebviewViewProvider {
  constructor(private readonly context: vscode.ExtensionContext) {}

  resolveWebviewView(
    webviewView: vscode.WebviewView,
    _ctx: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken
  ): void {
    const { webview } = webviewView;
    webview.options = {
      enableScripts: true,
      localResourceRoots: [],
    };
    webview.html = getLaunchpadHtml();

    webview.onDidReceiveMessage((msg: { type?: string }) => {
      if (msg?.type === "start") {
        void openGamePanel(this.context);
      }
    });
  }
}

function getLaunchpadHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline';" />
  <style>
    body { padding: 12px; margin: 0; font-family: var(--vscode-font-family); font-size: 13px; color: var(--vscode-foreground); line-height: 1.45; }
    h1 { font-size: 14px; font-weight: 600; margin: 0 0 8px; }
    p { margin: 0 0 14px; opacity: 0.9; }
    button { width: 100%; padding: 10px 12px; font-size: 13px; cursor: pointer; border: none; border-radius: 4px; background: var(--vscode-button-background); color: var(--vscode-button-foreground); }
    button:hover { background: var(--vscode-button-hoverBackground); }
    button:focus { outline: 1px solid var(--vscode-focusBorder); outline-offset: 2px; }
    .hint { font-size: 11px; opacity: 0.65; margin-top: 12px; margin-bottom: 0; }
  </style>
</head>
<body>
  <h1>Waiting on AI?</h1>
  <p>Play <strong>Stealth Hunter</strong> — pilot profile, 4 skins, guards shoot back, optional <code>npm run mp-relay</code> for squad ghosts (WASD, Space).</p>
  <button id="start" type="button">Start lot-games</button>
  <p class="hint">Also: play icon in the editor title bar, Command Palette, or <code>npm run play</code> in a terminal.</p>
  <script>
    (function () {
      var vscode = acquireVsCodeApi();
      document.getElementById("start").addEventListener("click", function () {
        vscode.postMessage({ type: "start" });
      });
    })();
  </script>
</body>
</html>`;
}

async function revealLaunchpadOnce(context: vscode.ExtensionContext): Promise<void> {
  if (context.globalState.get(REVEAL_LAUNCHPAD_ONCE_KEY)) {
    return;
  }
  await context.globalState.update(REVEAL_LAUNCHPAD_ONCE_KEY, true);
  try {
    await vscode.commands.executeCommand("workbench.view.extension.bugRunner");
  } catch {
    // Some forks use different command IDs; sidebar remains available from the activity bar.
  }
}

/**
 * Loads webview HTML via workspace.fs (works when Uri.fsPath is not on disk).
 */
async function openGamePanel(context: vscode.ExtensionContext): Promise<void> {
  try {
    const column = getGameColumn();
    const panel = vscode.window.createWebviewPanel(
      "bugRunner",
      "lot-games",
      column,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, "webview")],
      }
    );

    activeGameWebviewPanel = panel;
    panel.onDidDispose(() => {
      if (activeGameWebviewPanel === panel) {
        activeGameWebviewPanel = undefined;
      }
    });

    const installId = await getOrCreateInstallClientId(context);
    const cfg = vscode.workspace.getConfiguration("lotgames");
    const supabaseUrl = (cfg.get<string>("supabaseUrl") || "").trim();
    const supabaseAnonKey = (cfg.get<string>("supabaseAnonKey") || "").trim();
    const supabaseJson = JSON.stringify({ url: supabaseUrl, anonKey: supabaseAnonKey });

    context.subscriptions.push(
      panel.webview.onDidReceiveMessage((msg: { type?: string; name?: string; room?: string }) => {
        if (msg?.type === "mp-peer-joined") {
          const who = (msg.name || "").trim() || "Another pilot";
          const room = (msg.room || "").trim() || "?";
          void vscode.window.showInformationMessage(
            `lot-games: ${who} joined multiplayer room "${room}" (ghost sync — panel must stay open).`
          );
        }
      })
    );

    const webviewBase = vscode.Uri.joinPath(context.extensionUri, "webview");
    const styleUri = panel.webview.asWebviewUri(vscode.Uri.joinPath(webviewBase, "style.css"));
    const scriptUri = panel.webview.asWebviewUri(vscode.Uri.joinPath(webviewBase, "game.js"));
    const operativesRootUri = panel.webview.asWebviewUri(
      vscode.Uri.joinPath(webviewBase, "assets", "operatives")
    );

    const csp = [
      `default-src 'none'`,
      `img-src ${panel.webview.cspSource} data:`,
      `style-src ${panel.webview.cspSource} 'unsafe-inline'`,
      `script-src ${panel.webview.cspSource}`,
      `connect-src ${panel.webview.cspSource} https: wss: ws: http://127.0.0.1:* ws://127.0.0.1:* http://localhost:* ws://localhost:*`,
    ].join("; ");

    const htmlUri = vscode.Uri.joinPath(webviewBase, "index.html");
    const raw = await vscode.workspace.fs.readFile(htmlUri);
    let html = new TextDecoder("utf-8").decode(raw);
    html = html
      .replace(/\{\{CSP\}\}/g, csp)
      .replace(/\{\{STYLE_URI\}\}/g, styleUri.toString())
      .replace(/\{\{SCRIPT_URI\}\}/g, scriptUri.toString())
      .replace(/\{\{OPERATIVES_ROOT_URI\}\}/g, operativesRootUri.toString())
      .replace(/\{\{LOTGAMES_SUPABASE_JSON\}\}/g, supabaseJson)
      .replace(/\{\{LOTGAMES_INSTALL_ID_JSON\}\}/g, JSON.stringify(installId));

    panel.webview.html = html;
    log.appendLine("Opened lot-games webview panel.");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    log.appendLine(`Failed to open game: ${msg}`);
    if (err instanceof Error && err.stack) {
      log.appendLine(err.stack);
    }
    log.show(true);
    void vscode.window.showErrorMessage(
      `lot-games could not open. View → Output → "lot-games" for details. ${msg}`
    );
  }
}
