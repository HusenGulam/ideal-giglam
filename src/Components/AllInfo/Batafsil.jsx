import React, { useState, useEffect } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaEdit,
  FaTrash,
  FaCheck,
  FaArrowLeft, // <-- qo'shildi
} from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // <-- qo'shildi
import Container from "../Container/Container";

export default function Batafsil() {
  const navigate = useNavigate(); // <-- qo'shildi
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ["kirim", "chiqim", "avans"];

  const [kirimData, setKirimData] = useState([]);
  const [chiqimData, setChiqimData] = useState([]);
  const [avansData, setAvansData] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
  const [editType, setEditType] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    setKirimData(JSON.parse(localStorage.getItem("kirimData")) || []);
    setChiqimData(JSON.parse(localStorage.getItem("chiqimRecords")) || []);
    setAvansData(JSON.parse(localStorage.getItem("avansData")) || []);
  }, []);

  const saveData = (type, updatedData) => {
    if (type === "kirim") {
      setKirimData(updatedData);
      localStorage.setItem("kirimData", JSON.stringify(updatedData));
    } else if (type === "chiqim") {
      setChiqimData(updatedData);
      localStorage.setItem("chiqimRecords", JSON.stringify(updatedData));
    } else {
      setAvansData(updatedData);
      localStorage.setItem("avansData", JSON.stringify(updatedData));
    }
  };

  const handleDelete = (type, index) => {
    if (type === "kirim")
      saveData(type, kirimData.filter((_, i) => i !== index));
    else if (type === "chiqim")
      saveData(type, chiqimData.filter((_, i) => i !== index));
    else saveData(type, avansData.filter((_, i) => i !== index));
  };

  const handleEdit = (type, index) => {
    setEditType(type);
    setEditIndex(index);

    let rec =
      type === "kirim"
        ? kirimData[index]
        : type === "chiqim"
        ? chiqimData[index]
        : avansData[index];

    setFormData({ ...rec });
  };

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSave = () => {
    if (editType && editIndex !== null) {
      let updated;
      if (editType === "kirim") {
        updated = [...kirimData];
        updated[editIndex] = formData;
        saveData("kirim", updated);
      } else if (editType === "chiqim") {
        updated = [...chiqimData];
        updated[editIndex] = formData;
        saveData("chiqim", updated);
      } else {
        updated = [...avansData];
        updated[editIndex] = formData;
        saveData("avans", updated);
      }
      setEditIndex(null);
      setEditType(null);
      setFormData({});
    }
  };

  const renderMobileCards = (records, type) => (
    <div className="grid gap-4 sm:hidden">
      {records.map((rec, i) => (
        <div
          key={i}
          className="p-4 bg-white shadow rounded-lg border border-gray-200"
        >
          {Object.entries(rec).map(([key, val], idx) => (
            <p
              key={idx}
              className={`text-sm mb-1 ${
                type === "kirim" && key === "price"
                  ? "text-green-600 font-bold"
                  : type === "chiqim" && key === "price"
                  ? "text-red-600 font-bold"
                  : type === "avans" && key === "price"
                  ? "text-orange-600 font-bold"
                  : ""
              }`}
            >
              <span className="font-semibold capitalize">{key}: </span>
              {val}
              {(key === "price" || key === "Pul miqdori") && " so'm"}
            </p>
          ))}
          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={() => handleEdit(type, i)}
              className="bg-yellow-400 text-white p-2 rounded hover:bg-yellow-500"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => handleDelete(type, i)}
              className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderTable = (records, type) => {
    if (!records || records.length === 0)
      return <p className="text-center p-4">Ma'lumot yo‘q</p>;

    const headers =
      type === "kirim"
        ? ["Kirim turi", "Narxi", "Sana", "Izoh"]
        : type === "chiqim"
        ? ["Chiqim turi", "Pul miqdori", "Sana", "Izoh"]
        : ["Ism", "Familiya", "Pul miqdori", "Sana", "Izoh"];

    return (
      <>
        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full min-w-[700px] border-separate border-spacing-0">
            <thead>
              <tr className="bg-[#4B0A7A] text-white">
                {headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 border border-gray-200">
                    {h}
                  </th>
                ))}
                <th className="px-4 py-3 border border-gray-200">Tahrir</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec, i) => (
                <tr
                  key={i}
                  className="odd:bg-gray-50 even:bg-white hover:bg-gray-100"
                >
                  {Object.values(rec).map((val, idx) => (
                    <td
                      key={idx}
                      className={`px-4 py-2 text-center border border-gray-200 ${
                        type === "kirim" && idx === 1
                          ? "text-green-600 font-bold"
                          : type === "chiqim" && idx === 1
                          ? "text-red-600 font-bold"
                          : type === "avans" && idx === 2
                          ? "text-orange-600 font-bold"
                          : ""
                      }`}
                    >
                      {val}{" "}
                      {(idx === 1 && type !== "avans") ||
                      (idx === 2 && type === "avans")
                        ? "so'm"
                        : ""}
                    </td>
                  ))}
                  <td className="px-4 py-2 text-center border border-gray-200 flex justify-center gap-2">
                    <button
                      onClick={() => handleEdit(type, i)}
                      className="bg-yellow-400 text-white p-2 rounded hover:bg-yellow-500"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(type, i)}
                      className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        {renderMobileCards(records, type)}

        {/* Edit form */}
        {editType === type && editIndex !== null && (
          <div className="mt-4 p-4 bg-gray-100 rounded">
            <h4 className="font-bold mb-2 text-[#4B0A7A]">Tahrirlash</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(formData).map(([key, val], idx) => (
                <input
                  key={idx}
                  type={key === "price" ? "number" : "text"}
                  value={val}
                  placeholder={key}
                  className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#4B0A7A]"
                  onChange={(e) => handleChange(key, e.target.value)}
                />
              ))}
              <button
                onClick={handleSave}
                className="col-span-1 sm:col-span-2 bg-[#4B0A7A] text-white px-4 py-2 rounded hover:bg-[#3a085f] transition"
              >
                <FaCheck className="inline mr-2" /> Saqlash
              </button>
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <Container>
      {/* Orqaga tugma — Kirim komponentidagi kabi yuqoriga qo‘yildi */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-4 text-[#4B0A7A] hover:text-[#3a085f]"
      >
        <FaArrowLeft size={20} /> Orqaga
      </button>

      <div className="p-6 bg-gray-50 min-h-screen">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#4B0A7A]">
          📊 Totallar Overview
        </h2>

        {/* Tabs */}
        <div className="flex justify-center mb-6 gap-2 max-[400px]:flex-col">
          {slides.map((s, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                currentSlide === i
                  ? "bg-[#4B0A7A] text-white"
                  : "bg-white border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 "
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            <div className="min-w-full p-4">{renderTable(kirimData, "kirim")}</div>
            <div className="min-w-full p-4">{renderTable(chiqimData, "chiqim")}</div>
            <div className="min-w-full p-4">{renderTable(avansData, "avans")}</div>
          </div>
        </div>
      </div>
    </Container>
  );
}
