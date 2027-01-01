const express = require("express");
const http = require("node:http");
const { randomUUID } = require("node:crypto");
const cors = require("cors");
const { Server } = require("socket.io");

function createServer() {
  const app = express();
  const server = http.createServer(app);
  const origin = "http://localhost:3000";
  const io = new Server(server, { cors: { origin } });
  const recent = [];

  app.use(cors({ origin }));
  app.use(express.json({ limit: "16kb" }));

  // ส่งประวัติเมื่อเปิดหน้าใหม่หรือเชื่อมต่ออีกครั้ง
  io.on("connection", socket => socket.emit("history", recent));

  app.post("/api/notifications", (req, res) => {
    const { name, message } = req.body ?? {};
    if (typeof name !== "string" || typeof message !== "string" ||
        !name.trim() || !message.trim() || name.length > 50 || message.length > 500) {
      return res.status(400).json({ error: "กรอกชื่อ 1–50 ตัวอักษร และข้อความ 1–500 ตัวอักษร" });
    }

    const notification = {
      id: randomUUID(), name: name.trim(), message: message.trim(),
      createdAt: new Date().toISOString()
    };
    recent.unshift(notification);
    if (recent.length > 50) recent.pop();
    io.emit("notification", notification);
    res.status(201).json({ success: true, notification });
  });

  app.use((err, req, res, next) => {
    res.status(err.status || 500).json({ error: "ไม่สามารถประมวลผลข้อมูลได้" });
  });
  return { server, io };
}

if (require.main === module) {
  createServer().server.listen(4000, "localhost", () => console.log("API http://localhost:4000"));
}
module.exports = { createServer };
