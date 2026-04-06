/**
 * WebSocket relay for lot-games: squad ghosts + 1v1 duel rooms (DUEL-* max 2 peers).
 * Run: npm run mp-relay  (default port 8765, override with LOT_GAMES_MP_PORT)
 */

import { WebSocketServer } from "ws";

const PORT = process.env.LOT_GAMES_MP_PORT ? Number(process.env.LOT_GAMES_MP_PORT) : 8765;

/** @type {Map<string, Map<string, { ws: import('ws').WebSocket, name: string, skin: string, installId: string }>>} */
const rooms = new Map();

function maxPeersForRoom(roomId) {
  return String(roomId).toUpperCase().startsWith("DUEL-") ? 2 : 256;
}

function broadcast(roomId, msg, exceptWs) {
  const room = rooms.get(roomId);
  if (!room) {
    return;
  }
  const payload = JSON.stringify(msg);
  for (const [, peer] of room) {
    if (peer.ws !== exceptWs && peer.ws.readyState === 1) {
      peer.ws.send(payload);
    }
  }
}

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws) => {
  /** @type {{ room: string | null, id: string | null }} */
  const slot = { room: null, id: null };

  ws.on("message", (raw) => {
    let m;
    try {
      m = JSON.parse(String(raw));
    } catch {
      return;
    }

    if (m.t === "join") {
      const roomId = String(m.room || "default").slice(0, 24);
      const id = String(m.id || "p").slice(0, 32);
      const name = String(m.name || "Agent").slice(0, 24);
      const skin = String(m.skin || "ember").slice(0, 16);
      const installId = String(m.install_id || "").slice(0, 128);

      if (slot.room && slot.id) {
        const old = rooms.get(slot.room);
        if (old) {
          old.delete(slot.id);
          if (old.size === 0) {
            rooms.delete(slot.room);
          }
        }
      }

      if (!rooms.has(roomId)) {
        rooms.set(roomId, new Map());
      }
      const room = rooms.get(roomId);
      const cap = maxPeersForRoom(roomId);

      if (room.size >= cap && !room.has(id)) {
        ws.send(JSON.stringify({ t: "join_rejected", reason: "room_full" }));
        return;
      }

      for (const [oid, peer] of room) {
        if (peer.ws.readyState === 1) {
          ws.send(
            JSON.stringify({
              t: "peer_join",
              id: oid,
              name: peer.name,
              skin: peer.skin,
              install_id: peer.installId,
            })
          );
        }
      }

      room.set(id, { ws, name, skin, installId });
      slot.room = roomId;
      slot.id = id;

      ws.send(JSON.stringify({ t: "joined", room: roomId, id }));
      broadcast(
        roomId,
        { t: "peer_join", id, name, skin, install_id: installId },
        ws
      );
      return;
    }

    if (!slot.room || !slot.id) {
      return;
    }

    const duelTypes = new Set(["duel_damage", "duel_elim", "duel_start", "duel_hp"]);
    if (duelTypes.has(m.t)) {
      broadcast(slot.room, m, ws);
      return;
    }

    if (m.t === "state") {
      const inst =
        m.install_id != null ? String(m.install_id).slice(0, 128) : "";
      broadcast(
        slot.room,
        {
          t: "state",
          id: slot.id,
          x: Number(m.x),
          y: Number(m.y),
          a: Number(m.a),
          ...(inst ? { install_id: inst } : {}),
        },
        ws
      );
    } else if (m.t === "shoot") {
      broadcast(
        slot.room,
        {
          t: "shoot",
          id: slot.id,
          x: Number(m.x),
          y: Number(m.y),
          a: Number(m.a),
        },
        ws
      );
    }
  });

  ws.on("close", () => {
    if (slot.room && slot.id) {
      const room = rooms.get(slot.room);
      if (room) {
        room.delete(slot.id);
        broadcast(slot.room, { t: "peer_leave", id: slot.id }, null);
        if (room.size === 0) {
          rooms.delete(slot.room);
        }
      }
    }
  });
});

console.log("");
console.log("  lot-games multiplayer relay");
console.log(`  ws://127.0.0.1:${PORT}`);
console.log("  DUEL-* rooms allow at most 2 pilots (1v1).");
console.log("");
