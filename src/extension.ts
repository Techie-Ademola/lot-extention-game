import * as vscode from "vscode";

const LAUNCHPAD_VIEW_TYPE = "bugRunner.launchpad";
const REVEAL_LAUNCHPAD_ONCE_KEY = "bugRunner.revealedLaunchpadOnce";
const INSTALL_CLIENT_KEY = "bugRunner.installClientId";

let log: vscode.OutputChannel;
/** Last opened game webview panel (for postMessage from commands). */
let activeGameWebviewPanel: vscode.WebviewPanel | undefined;

function getWebviewLotgamesConfigJson(): string {
  const cfg = vscode.workspace.getConfiguration("lotgames");
  const multiplayerRelayUrl = (cfg.get<string>("multiplayerRelayUrl") || "ws://127.0.0.1:8765").trim();
  return JSON.stringify({
    url: "",
    anonKey: "",
    multiplayerRelayUrl: multiplayerRelayUrl || "ws://127.0.0.1:8765",
  });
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

/**
 * Column for the game webview: active editor group when possible, otherwise first column.
 */
function getGameColumn(): vscode.ViewColumn {
  const col = vscode.window.activeTextEditor?.viewColumn;
  if (col !== undefined && col >= vscode.ViewColumn.One) {
    return col;
  }
  return vscode.ViewColumn.One;
}

export function activate(context: vscode.ExtensionContext): void {
  log = vscode.window.createOutputChannel("LOT-fight");
  log.appendLine("LOT-fight extension activated.");
  context.subscriptions.push(log);

  context.subscriptions.push(
    vscode.commands.registerCommand("bugRunner.start", () => {
      void openGamePanel(context);
    }),
    vscode.commands.registerCommand("bugRunner.showLaunchpad", async () => {
      try {
        await vscode.commands.executeCommand("workbench.view.extension.bugRunner");
      } catch {
        vscode.window.showInformationMessage("Open LOT-fight from the activity bar (icon on the left).");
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
          "Open LOT-fight first (Start LOT-fight), then run this command again."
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

  void revealLaunchpadOnce(context);
}

export function deactivate(): void {
  /* no-op */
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
  <p>Play <strong>LOT-fight</strong> (Stealth Hunter) — tags, duels over a relay (<code>npm run mp-relay</code>), WASD + Space.</p>
  <button id="start" type="button">Start LOT-fight</button>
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
    /* sidebar remains available from the activity bar */
  }
}

async function openGamePanel(context: vscode.ExtensionContext): Promise<void> {
  try {
    const column = getGameColumn();
    const panel = vscode.window.createWebviewPanel(
      "bugRunner",
      "LOT-fight",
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
    const supabaseJson = getWebviewLotgamesConfigJson();

    context.subscriptions.push(
      panel.webview.onDidReceiveMessage((msg: { type?: string; name?: string; room?: string }) => {
        if (msg?.type === "mp-peer-joined") {
          const who = (msg.name || "").trim() || "Another pilot";
          const room = (msg.room || "").trim() || "?";
          void vscode.window.showInformationMessage(
            `LOT-fight: ${who} joined multiplayer room "${room}" (keep the panel open).`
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
    log.appendLine("Opened LOT-fight webview panel.");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    log.appendLine(`Failed to open game: ${msg}`);
    if (err instanceof Error && err.stack) {
      log.appendLine(err.stack);
    }
    log.show(true);
    void vscode.window.showErrorMessage(
      `LOT-fight could not open. View → Output → "LOT-fight" for details. ${msg}`
    );
  }
}
