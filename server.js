const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { EventEmitter } = require("events");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.join(__dirname, "public");
const rooms = new Map();
const MAX_PAYLOAD = 512 * 1024;
const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml"
};

// Small WebSocket implementation using only Node.js built-in modules.
// Browsers send masked frames; this class parses them and emits text messages.
class WebSocketPeer extends EventEmitter {
  constructor(socket, head) {
    super();
    this.socket = socket;
    this.readyState = 1; // OPEN
    this.buffer = head && head.length ? Buffer.from(head) : Buffer.alloc(0);
    this.fragments = [];
    this.fragmentBytes = 0;
    socket.setNoDelay(true);
    socket.on("data", chunk => {
      this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
      this.parseFrames();
    });
    socket.on("close", () => this.finishClose());
    socket.on("error", err => this.emit("error", err));
    if (this.buffer.length) this.parseFrames();
  }

  send(text) {
    if (this.readyState !== 1 || this.socket.destroyed) return false;
    const payload = Buffer.from(String(text), "utf8");
    if (payload.length > MAX_PAYLOAD) return false;
    const frame = this.makeFrame(0x1, payload);
    if (this.socket.writableLength > 512 * 1024) return false;
    return this.socket.write(frame);
  }

  close(code = 1000, reason = "") {
    if (this.readyState !== 1) return;
    this.readyState = 2; // CLOSING
    const reasonBytes = Buffer.from(reason).subarray(0, 100);
    const payload = Buffer.alloc(2 + reasonBytes.length);
    payload.writeUInt16BE(code, 0);
    reasonBytes.copy(payload, 2);
    try { this.socket.write(this.makeFrame(0x8, payload), () => this.socket.end()); }
    catch { this.socket.destroy(); }
  }

  finishClose() {
    if (this.readyState === 3) return;
    this.readyState = 3;
    this.emit("close");
  }

  makeFrame(opcode, payload) {
    const len = payload.length;
    let header;
    if (len < 126) {
      header = Buffer.alloc(2);
      header[1] = len;
    } else if (len <= 0xffff) {
      header = Buffer.alloc(4);
      header[1] = 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[1] = 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    header[0] = 0x80 | opcode; // FIN + opcode
    return Buffer.concat([header, payload]);
  }

  parseFrames() {
    while (this.buffer.length >= 2 && this.readyState !== 3) {
      const b0 = this.buffer[0], b1 = this.buffer[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let length = b1 & 0x7f;
      let offset = 2;

      if (b0 & 0x70) return this.close(1002, "Reserved bits not supported");
      if (!masked) return this.close(1002, "Client frames must be masked");
      if (length === 126) {
        if (this.buffer.length < 4) return;
        length = this.buffer.readUInt16BE(2);
        offset = 4;
      } else if (length === 127) {
        if (this.buffer.length < 10) return;
        const bigLength = this.buffer.readBigUInt64BE(2);
        if (bigLength > BigInt(MAX_PAYLOAD)) return this.close(1009, "Message too large");
        length = Number(bigLength);
        offset = 10;
      }

      const isControl = opcode >= 0x8;
      if (length > MAX_PAYLOAD || (isControl && (!fin || length > 125))) return this.close(1009, "Invalid frame size");
      const total = offset + 4 + length;
      if (this.buffer.length < total) return;

      const mask = this.buffer.subarray(offset, offset + 4);
      const payload = Buffer.from(this.buffer.subarray(offset + 4, total));
      for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      this.buffer = this.buffer.subarray(total);

      if (opcode === 0x8) {
        if (this.readyState === 1) {
          this.readyState = 2;
          this.socket.write(this.makeFrame(0x8, payload), () => this.socket.end());
        } else this.socket.end();
        return;
      }
      if (opcode === 0x9) { this.socket.write(this.makeFrame(0xA, payload)); continue; }
      if (opcode === 0xA) continue;

      if (opcode === 0x1 || opcode === 0x2) {
        if (this.fragments.length) return this.close(1002, "Unexpected data frame");
        if (fin) {
          if (opcode === 0x1) this.emit("message", payload);
        } else {
          this.fragments = [payload];
          this.fragmentBytes = payload.length;
        }
        continue;
      }
      if (opcode === 0x0) {
        if (!this.fragments.length) return this.close(1002, "Unexpected continuation frame");
        this.fragmentBytes += payload.length;
        if (this.fragmentBytes > MAX_PAYLOAD) return this.close(1009, "Message too large");
        this.fragments.push(payload);
        if (fin) {
          const message = Buffer.concat(this.fragments, this.fragmentBytes);
          this.fragments = [];
          this.fragmentBytes = 0;
          this.emit("message", message);
        }
        continue;
      }
      return this.close(1002, "Unknown opcode");
    }
  }
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("OK");
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname); }
  catch { res.writeHead(400); return res.end("Bad request"); }
  if (pathname === "/") pathname = "/index.html";
  const filePath = path.resolve(ROOT, "." + pathname);
  if (filePath !== path.join(ROOT, "index.html") && !filePath.startsWith(ROOT + path.sep)) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(err.code === "ENOENT" ? 404 : 500); return res.end(err.code === "ENOENT" ? "Not found" : "Server error"); }
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"
    });
    res.end(data);
  });
});

function send(peer, data) {
  if (peer.readyState === 1) peer.send(JSON.stringify(data));
}
function leaveRoom(peer) {
  if (!peer.roomCode) return;
  const code = peer.roomCode, room = rooms.get(code);
  peer.roomCode = null; peer.playerNumber = null;
  if (!room) return;
  const remaining = room.filter(client => client !== peer);
  if (!remaining.length) rooms.delete(code);
  else {
    remaining.capacity = room.capacity || 2;
    remaining.gameMode = room.gameMode || "basic";
    remaining.matchType = room.matchType || "casual";
    rooms.set(code, remaining);
    for (const other of remaining) {
      send(other, { type: "peerLeft" });
      send(other, { type: "roomUpdate", room: code, connected: remaining.length, capacity: remaining.capacity });
    }
  }
}

server.on("upgrade", (req, socket, head) => {
  const upgrade = String(req.headers.upgrade || "").toLowerCase();
  const key = req.headers["sec-websocket-key"];
  const version = req.headers["sec-websocket-version"];
  if (upgrade !== "websocket" || !key || version !== "13") {
    socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
    return socket.destroy();
  }
  const accept = crypto.createHash("sha1")
    .update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")
    .digest("base64");
  socket.write(
    "HTTP/1.1 101 Switching Protocols\r\n" +
    "Upgrade: websocket\r\nConnection: Upgrade\r\n" +
    "Sec-WebSocket-Accept: " + accept + "\r\n\r\n"
  );

  const peer = new WebSocketPeer(socket, head);
  peer.roomCode = null;
  peer.playerNumber = null;
  peer.lastMessageAt = 0;

  peer.on("message", raw => {
    const now = Date.now();
    if (now - peer.lastMessageAt < 8) return;
    peer.lastMessageAt = now;
    let msg;
    try { msg = JSON.parse(raw.toString("utf8")); }
    catch { return send(peer, { type: "error", message: "Invalid JSON" }); }
    if (!msg || typeof msg.type !== "string") return;

    if (msg.type === "join") {
      if (peer.roomCode) return send(peer, { type: "error", message: "Already in a room" });
      const code = String(msg.room || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
      if (code.length !== 5) return send(peer, { type: "error", message: "Room code must be 5 characters" });
      const requestedCapacity = Number(msg.capacity);
      const capacity = [2, 3, 4].includes(requestedCapacity) ? requestedCapacity : 2;
      const gameMode = String(msg.gameMode || "basic").slice(0, 16);
      const matchType = msg.matchType === "ranked" ? "ranked" : "casual";
      const allowedModes = new Set(["basic", "ffa3", "draft3", "team2", "single"]);
      if (!allowedModes.has(gameMode)) return send(peer, { type: "error", message: "Unknown game mode" });
      const expectedCapacity = gameMode === "ffa3" ? 3 : gameMode === "team2" ? 4 : 2;
      if (capacity !== expectedCapacity) return send(peer, { type: "error", message: "Room size does not match game mode" });
      let room = rooms.get(code);
      if (!room) {
        room = [];
        room.capacity = capacity;
        room.gameMode = gameMode;
        room.matchType = matchType;
        rooms.set(code, room);
      }
      if (room.capacity !== capacity || room.gameMode !== gameMode || room.matchType !== matchType) return send(peer, { type: "error", message: "This room uses a different match type, game mode or player count" });
      if (room.length >= room.capacity) return send(peer, { type: "error", message: "Room is full" });
      peer.roomCode = code; peer.playerNumber = room.length + 1; room.push(peer);
      send(peer, { type: "joined", room: code, player: peer.playerNumber, capacity: room.capacity, gameMode: room.gameMode, matchType: room.matchType });
      for (const member of room) send(member, { type: "roomUpdate", room: code, connected: room.length, capacity: room.capacity });
      if (room.length === room.capacity) for (const member of room) send(member, { type: "peer" });
      return;
    }

    if (!peer.roomCode) return send(peer, { type: "error", message: "Join a room first" });
    if (msg.type === "heartbeat") return send(peer, { type: "pong", at: Date.now() });
    if (msg.type === "leave") { leaveRoom(peer); return send(peer, { type: "left" }); }

    const playerMessages = new Set(["roundConfig"]);
    const hostMessages = new Set(["battleStart", "battleState", "roundEnd"]);
    if (!playerMessages.has(msg.type) && !hostMessages.has(msg.type)) return;
    if (hostMessages.has(msg.type) && peer.playerNumber !== 1) return;

    const room = rooms.get(peer.roomCode);
    if (!room) return;
    for (const other of room) if (other !== peer) send(other, { type: "relay", player: peer.playerNumber, data: msg });
  });
  peer.on("close", () => leaveRoom(peer));
  peer.on("error", () => leaveRoom(peer));
});

server.listen(PORT, "0.0.0.0", () => console.log(`BALL ARENA ONLINE listening on ${PORT}`));
