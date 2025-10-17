import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function openDb() {
  return open({
    filename: "./shop.db",
    driver: sqlite3.Database,
  });
}

export async function initDb() {
  const db = await openDb();

  // Tạo bảng người dùng
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT
    );
  `);

  // Tạo bảng sản phẩm
  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      userId INTEGER,
      FOREIGN KEY(userId) REFERENCES users(id)
    );
  `);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      productId INTEGER,
      quantity INTEGER,
      total REAL,
      createdAt TEXT,
      FOREIGN KEY(userId) REFERENCES users(id),
      FOREIGN KEY(productId) REFERENCES products(id)
    );
  `);

  // Thêm dữ liệu mẫu
  await seedProducts(db);
}

// Hàm thêm dữ liệu mẫu nếu chưa có sản phẩm
async function seedProducts(db) {
  const count = await db.get("SELECT COUNT(*) as c FROM products");
  if (count.c === 0) {
    const products = [
      { name: "Áo thun nam cotton", price: 150000, userId: 1 },
      { name: "Quần jean nữ ống suông", price: 320000, userId: 1 },
      { name: "Giày thể thao sneaker", price: 450000, userId: 1 },
      { name: "Balo laptop chống nước", price: 270000, userId: 1 },
      { name: "Mũ lưỡi trai phong cách", price: 80000, userId: 1 },
      { name: "Áo khoác hoodie unisex", price: 240000, userId: 1 },
      { name: "Tai nghe Bluetooth TWS", price: 390000, userId: 1 },
      { name: "Bình giữ nhiệt 500ml", price: 120000, userId: 1 },
      { name: "Đồng hồ thời trang nam", price: 550000, userId: 1 },
      { name: "Túi đeo chéo mini", price: 130000, userId: 1 },
    ];

    for (const p of products) {
      await db.run("INSERT INTO products (name, price, userId) VALUES (?, ?, ?)", [
        p.name,
        p.price,
        p.userId,
      ]);
    }

    console.log("✅ Đã thêm 10 sản phẩm mẫu vào database.");
  }
}
