import React, { useState } from "react";   // 🟢 thêm dòng này
import axios from "axios";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, data);
      alert("Đăng nhập thành công!");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.href = "/profile";
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi đăng nhập");
    }
  };

  return (
    <div>
      <h2>🔐 Đăng nhập</h2>
      <input
        placeholder="Email"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Mật khẩu"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />
      <button onClick={handleLogin}>Đăng nhập</button>
    </div>
  );
}
