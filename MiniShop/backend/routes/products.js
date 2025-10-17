import express from "express";
import { openDb } from "../db.js";

const router = express.Router();

// Lấy danh sách sản phẩm
router.get("/", async (req, res) => {
  const db = await openDb();
  const products = await db.all(
    "SELECT products.*, users.name as owner FROM products JOIN users ON users.id = products.userId"
  );
  res.json(products);
});

// Thêm sản phẩm
router.post("/", async (req, res) => {
  const { name, price, userId } = req.body;
  const db = await openDb();
  await db.run("INSERT INTO products (name, price, userId) VALUES (?, ?, ?)", [
    name,
    price,
    userId,
  ]);
  res.json({ message: "Thêm sản phẩm thành công!" });
});

export default router;
