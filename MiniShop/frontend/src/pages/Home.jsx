import React, { useEffect, useState } from "react";   // 🟢 thêm dòng này
import axios from "axios";
import ProductCard from "../components/ProductCard.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", userId: "" });

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/products`).then((res) => setProducts(res.data));
  }, []);

  const addProduct = async () => {
    if (!form.userId) return alert("Bạn cần nhập ID người dùng!");
    await axios.post(`${import.meta.env.VITE_API_URL}/products`, form);
    alert("Đã thêm sản phẩm!");
  };

  return (
    <div>
      <h2>🛍️ Danh sách sản phẩm</h2>
      <div>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <hr />
      <h3>Thêm sản phẩm</h3>
      <input
        placeholder="Tên sản phẩm"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Giá"
        type="number"
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <input
        placeholder="ID người dùng"
        onChange={(e) => setForm({ ...form, userId: e.target.value })}
      />
      <button onClick={addProduct}>Thêm</button>
    </div>
  );
}
