import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Login from "./Login/Login";
import AdminPage from "./Admin/Admin";
import DeliveryPage from "./Deliver/Deliver";
import WashingPage from "./Washer/Washer";
import PackingPage from "./Packer/Packer";

export default function Components() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Admin" element={<AdminPage />} />
        <Route path="/Deliver" element={<DeliveryPage />} />
        <Route path="/Washer" element={<WashingPage />} />
        <Route path="/Packer" element={<PackingPage />} />
      </Routes>
    </Router>
  );
}
