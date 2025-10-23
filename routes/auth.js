import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";

const router = express.Router();

// Registrar barbeiro (opcional, pode ser usado pra criar o primeiro admin)
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    await db.query(
      "INSERT INTO barbers (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, hash]
    );
    res.status(201).json({ message: "Barbeiro registrado com sucesso!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao registrar barbeiro" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query("SELECT * FROM barbers WHERE email = ?", [email]);

    if (rows.length === 0) return res.status(401).json({ error: "Email não encontrado" });

    const barber = rows[0];
    const match = await bcrypt.compare(password, barber.password_hash);

    if (!match) return res.status(401).json({ error: "Senha incorreta" });

    const token = jwt.sign({ id: barber.id, name: barber.name }, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });

    res.json({ message: "Login realizado com sucesso", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro no login" });
  }
});

export default router;
