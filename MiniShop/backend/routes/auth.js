import express from "express";
import bcrypt from "bcrypt";
import { openDb } from "../db.js";

const router = express.Router();

// Đăng ký
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const db = await openDb();

  const existing = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  if (existing) return res.status(400).json({ message: "Email đã tồn tại!" });

  const hash = await bcrypt.hash(password, 10);
  await db.run("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
    name,
    email,
    hash,
  ]);

  res.json({ message: "Đăng ký thành công!" });
});

// Đăng nhập
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const db = await openDb();
  const user = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  if (!user) return res.status(400).json({ message: "Sai tài khoản hoặc mật khẩu!" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Sai mật khẩu!" });

  res.json({ message: "Đăng nhập thành công!", user });
});

// Lấy thông tin người dùng
router.get("/profile/:id", async (req, res) => {
  const db = await openDb();
  const user = await db.get("SELECT id, name, email FROM users WHERE id = ?", [req.params.id]);
  if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng!" });
  res.json(user);
});

export default router;
