import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return (window.location.href = "/login");

    axios
      .get(`${import.meta.env.VITE_API_URL}/orders/user/${user.id}`)
      .then((res) => setOrders(res.data));
  }, []);

  return (
    <div>
      <h2>📦 Đơn hàng của bạn</h2>
      {orders.length === 0 ? (
        <p>Chưa có đơn hàng nào</p>
      ) : (
        <ul>
          {orders.map((o) => (
            <li key={o.id}>
              {o.productName} × {o.quantity} = {o.total} đ
              <br />
              <small>Ngày đặt: {new Date(o.createdAt).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
