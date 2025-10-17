import React from "react";
import axios from "axios";

export default function ProductCard({ product }) {
  const handleOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Vui lòng đăng nhập trước khi đặt hàng!");

    const quantity = prompt("Nhập số lượng muốn mua:", "1");
    if (!quantity) return;

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/orders`, {
        userId: user.id,
        productId: product.id,
        quantity: parseInt(quantity),
      });
      alert(res.data.message + " Tổng tiền: " + res.data.total + " đ");
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi khi đặt hàng!");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        margin: "8px",
        padding: "12px",
        borderRadius: "8px",
      }}
    >
      <h4>{product.name}</h4>
      <p>Giá: {product.price} đ</p>
      <small>Người đăng: {product.owner || "Admin"}</small>
      <br />
      <button onClick={handleOrder}>🛒 Đặt hàng</button>
    </div>
  );
}
