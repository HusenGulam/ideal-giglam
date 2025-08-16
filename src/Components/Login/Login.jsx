import React, { useState } from "react";
import { useNavigate } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Logo from "./logo.jpg";

export default function Login() {
  const [role, setRole] = useState("");
  const [name, setName] = useState(""); 
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const passwords = {
    Admin: "admin123",
    Deliver: "del123",
    Washer: "wash123",
    Packer: "pack123",
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (role && password === passwords[role]) {
      // Ma’lumotlarni saqlash
      localStorage.setItem("user", JSON.stringify({ name, role }));
      navigate(`/${role}`);
    } else {
      alert("Xato parol yoki ishchi turi tanlanmagan!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#4B0A7A]">
      <img src={Logo} className="w-[200px] max-[300px]:w-[50%]" alt="Ideal Gilam Logo" />
      <br />
      <form
        onSubmit={handleLogin}
        className="bg-white rounded-2xl shadow-lg p-6 w-[350px] flex flex-col items-center space-y-6  max-[400px]:w-[90%] max-[400px]:h-[50%] max-[400px]:space-y-2 max-[400px]:p-3"
      >
        <div className="w-full">
          <label className="block text-[#4B0A7A] font-semibold mb-1">
            Ishchi turi:
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-1 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500]:"
          >
            <option value="" className="bg-[#4B0A7A] text-[#fff]">Tanlang</option>
            <option value="Admin" className="bg-[#4B0A7A] text-[#fff]">Admin</option>
            <option value="Deliver" className="bg-[#4B0A7A] text-[#fff]">Yetkazib beruvchi</option>
            <option value="Washer" className="bg-[#4B0A7A] text-[#fff]">Yuvuvchi</option>
            <option value="Packer" className="bg-[#4B0A7A] text-[#fff]">Qadoqlovchi</option>
          </select>
        </div>

        <div className="w-full">
          <label className="block text-[#4B0A7A] font-semibold mb-1">
            Ismingiz:
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        
        <div className="w-full relative">
          <label className="block text-[#4B0A7A] font-semibold mb-1">
            Parol:
          </label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 cursor-pointer text-gray-600"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-[#4B0A7A]  text-white font-bold py-2 px-4 rounded-lg transition duration-300 max-[200px]:text-[10px]"
        >
          Kirish
        </button>
      </form>
    </div>
  );
}
