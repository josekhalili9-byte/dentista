import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("dentist.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    service TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/reservations", (req, res) => {
    const { name, email, phone, date, time, service } = req.body;
    
    if (!name || !email || !phone || !date || !time || !service) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
      const stmt = db.prepare(
        "INSERT INTO reservations (name, email, phone, date, time, service) VALUES (?, ?, ?, ?, ?, ?)"
      );
      const result = stmt.run(name, email, phone, date, time, service);
      res.status(201).json({ id: result.lastInsertRowid });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al guardar la reserva" });
    }
  });

  app.get("/api/reservations", (req, res) => {
    const password = req.headers["x-admin-password"];
    
    if (password !== "8718") {
      return res.status(401).json({ error: "No autorizado" });
    }

    try {
      const reservations = db.prepare("SELECT * FROM reservations ORDER BY date DESC, time DESC").all();
      res.json(reservations);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al obtener las reservas" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
