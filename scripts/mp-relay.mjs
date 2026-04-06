/**
 * Minimal WebSocket relay for lot-games online squad sync.
 * Run: npm run mp-relay  (default port 8765, override with LOT_GAMES_MP_PORT)
 *
 * Clients join a room and broadcast movement / cosmetic shots to peers.
 */

import { WebSocketServer } from "ws";

const PORT = process.env.LOT_GAMES_MP_PORT ? Number(process.env.LOT_GAMES_MP_PORT) : 8765;

/** @type {Map<string, Map<string, { ws: import('ws').WebSocket, name: string, skin: string }>>} */
const rooms = new Map();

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
      const roomId = String(m.room || "default").slice(0, 16);
      const id = String(m.id || "p").slice(0, 32);
      const name = String(m.name || "Agent").slice(0, 24);
      const skin = String(m.skin || "ember").slice(0, 16);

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

      for (const [oid, peer] of room) {
        if (peer.ws.readyState === 1) {
          ws.send(JSON.stringify({ t: "peer_join", id: oid, name: peer.name, skin: peer.skin }));
        }
      }

      room.set(id, { ws, name, skin });
      slot.room = roomId;
      slot.id = id;

      ws.send(JSON.stringify({ t: "joined", room: roomId, id }));
      broadcast(roomId, { t: "peer_join", id, name, skin }, ws);
      return;
    }

    if (!slot.room || !slot.id) {
      return;
    }

    if (m.t === "state") {
      broadcast(
        slot.room,
        {
          t: "state",
          id: slot.id,
          x: Number(m.x),
          y: Number(m.y),
          a: Number(m.a),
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
console.log("  Share the same room code in the game briefing.");
console.log("");
