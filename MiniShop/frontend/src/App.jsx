import React from "react";              // 🟢 Thêm dòng này
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import Orders from "./pages/Orders.jsx";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <nav>
        <Link to="/">🏠 Trang chủ</Link> |{" "}
        <Link to="/login">Đăng nhập</Link> |{" "}
        <Link to="/register">Đăng ký</Link> |{" "}
        
        <Link to="/profile">Trang cá nhân</Link> |{" "}
        <Link to="/orders">Đơn hàng</Link>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} />

      </Routes>
    </div>
  );
}

export default App;
