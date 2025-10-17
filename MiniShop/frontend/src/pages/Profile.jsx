import React, { useEffect, useState } from "react";   // 🟢 thêm dòng này
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    if (!u) return (window.location.href = "/login");
    axios.get(`${import.meta.env.VITE_API_URL}/profile/${u.id}`).then((res) => setUser(res.data));
  }, []);

  return (
    <div>
      <h2>👤 Trang cá nhân</h2>
      {user ? (
        <div>
          <p>Họ tên: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>ID: {user.id}</p>
        </div>
      ) : (
        <p>Đang tải...</p>
      )}
    </div>
  );
}
