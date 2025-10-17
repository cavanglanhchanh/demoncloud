import express from "express";
import { openDb } from "../db.js";

const router = express.Router();

// Tạo đơn hàng mới
router.post("/", async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    const db = await openDb();

    const product = await db.get("SELECT price FROM products WHERE id = ?", [productId]);
    if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm!" });

    const total = product.price * quantity;
    const createdAt = new Date().toISOString();

    await db.run(
      "INSERT INTO orders (userId, productId, quantity, total, createdAt) VALUES (?, ?, ?, ?, ?)",
      [userId, productId, quantity, total, createdAt]
    );

    res.json({ message: "✅ Đặt hàng thành công!", total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi khi đặt hàng!" });
  }
});

// Xem danh sách đơn hàng của 1 người dùng
router.get("/user/:userId", async (req, res) => {
  const db = await openDb();
  const orders = await db.all(
    `SELECT o.*, p.name AS productName, p.price AS priceEach
     FROM orders o JOIN products p ON p.id = o.productId
     WHERE o.userId = ? ORDER BY o.createdAt DESC`,
    [req.params.userId]
  );
  res.json(orders);
});

export default router;
