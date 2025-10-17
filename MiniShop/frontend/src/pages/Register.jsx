import React, { useState } from "react";   // 🟢 thêm dòng này
import axios from "axios";

export default function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const handleRegister = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/register`, data);
      alert("Đăng ký thành công!");
      window.location.href = "/login";
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi đăng ký");
    }
  };

  return (
    <div>
      <h2>📝 Đăng ký</h2>
      <input placeholder="Họ tên" onChange={(e) => setData({ ...data, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setData({ ...data, email: e.target.value })} />
      <input
        type="password"
        placeholder="Mật khẩu"
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />
      <button onClick={handleRegister}>Đăng ký</button>
    </div>
  );
}
