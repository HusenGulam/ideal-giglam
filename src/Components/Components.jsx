import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Login from "./Login/Login";
import AdminPage from "./Admin/Admin";
import DeliveryPage from "./Deliver/Deliver";
import WashingPage from "./Washer/Washer";
import PackingPage from "./Packer/Packer";
import Info from "./Info/Info";
import Kirim from "./AllInfo/Kirim";
import Chiqim from "./AllInfo/Chiqim";
import Avans from "./AllInfo/Avans";
import Batafsil from "./AllInfo/Batafsil";

export default function Components() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Admin" element={<AdminPage />} />
        <Route path="/Deliver" element={<DeliveryPage />} />
        <Route path="/Washer" element={<WashingPage />} />
        <Route path="/Packer" element={<PackingPage />} />
        <Route path="/info" element={<Info/>} />
        <Route path="/kirim" element={<Kirim/>}/>
        <Route path="/chiqim" element={<Chiqim/>}/>
        <Route path="/avans" element={<Avans/>} />
        <Route path="/batafsil" element={<Batafsil/>}/>
      </Routes>
    </Router>
  );
}
