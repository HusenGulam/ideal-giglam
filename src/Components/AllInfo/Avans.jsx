import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Container from "../Container/Container";

export default function Avans() {
  const navigate = useNavigate();
  const [records, setRecords] = useState(() => {
    return JSON.parse(localStorage.getItem("avansData") || "[]");
  });
  const [title, setTitle] = useState("");
  const [surname, setSurname] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");
  const [comment, setComment] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("avansData", JSON.stringify(records));
  }, [records]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !date) return;

    const newRecord = { title, surname, price, date, comment };

    if (editIndex !== null) {
      const updated = [...records];
      updated[editIndex] = newRecord;
      setRecords(updated);
      setEditIndex(null);
    } else {
      setRecords([newRecord, ...records]);
    }

    setTitle("");
    setSurname("");
    setPrice("");
    setDate("");
    setComment("");
  };

  const handleEdit = (index) => {
    const rec = records[index];
    setTitle(rec.title);
    setSurname(rec.surname);
    setPrice(rec.price);
    setDate(rec.date);
    setComment(rec.comment);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setRecords(records.filter((_, i) => i !== index));
  };

  return (
    <Container>
      {/* Orqaga tugma */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-4 text-[#4B0A7A] hover:text-[#3a085f]"
      >
        <FaArrowLeft size={20} /> Orqaga
      </button>

      <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
        {/* Form */}
        <div className="mx-auto bg-white p-4 sm:p-6 rounded-lg shadow mb-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-4 text-[#4B0A7A]">
            {editIndex !== null ? "Avansni tahrirlash" : "Avans qo'shish"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Ism"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B0A7A]"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <input
                type="text"
                placeholder="Familiya"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B0A7A]"
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
              />
              <input
                type="number"
                placeholder="Pul miqdori"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B0A7A]"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <input
                type="date"
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B0A7A]"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <input
                type="text"
                placeholder="Izoh..."
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4B0A7A] sm:col-span-2 lg:col-span-4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <button
                type="submit"
                className="col-span-1 sm:col-span-2 lg:col-span-4 bg-[#4B0A7A] text-white px-4 py-2 rounded hover:bg-[#3a085f] transition"
              >
                {editIndex !== null ? "Saqlash" : "Avans qo'shish"}
              </button>
            </div>
          </form>
        </div>

        {/* Records list (desktop + mobile) */}
        {records.length > 0 && (
          <div className="mx-auto bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-separate border-spacing-0 min-w-[700px]">
                <thead>
                  <tr className="bg-[#4B0A7A] text-white">
                    <th className="px-4 py-3 text-center border border-gray-200">Ism</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Familiya</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Pul miqdori</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Sana</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Izoh</th>
                    <th className="px-4 py-3 text-center border border-gray-200">Tahrir</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((rec, i) => (
                    <tr key={i} className="odd:bg-gray-50 even:bg-white hover:bg-gray-100">
                      <td className="px-4 py-2 text-center border border-gray-200">{rec.title}</td>
                      <td className="px-4 py-2 text-center border border-gray-200">{rec.surname}</td>
                      <td className="px-4 py-2 text-orange-600 font-bold text-center border border-gray-200">{rec.price} so'm</td>
                      <td className="px-4 py-2 text-center border border-gray-200">{rec.date}</td>
                      <td className="px-4 py-2 text-center border border-gray-200">{rec.comment}</td>
                      <td className="px-4 py-2 text-center border border-gray-200">
                        <div className="flex gap-1 justify-center">
                          <button onClick={() => handleEdit(i)} className="bg-yellow-400 text-white p-2 rounded hover:bg-yellow-500">
                            <FaEdit />
                          </button>
                          <button onClick={() => handleDelete(i)} className="bg-red-500 text-white p-2 rounded hover:bg-red-600">
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden">
              {records.map((rec, i) => (
                <div key={i} className="p-4 border-b border-gray-200 last:border-b-0">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-[#4B0A7A]">{rec.title} {rec.surname}</h3>
                        <p className="text-orange-600 font-bold">{rec.price} so'm</p>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => handleEdit(i)} className="bg-yellow-400 text-white p-2 rounded hover:bg-yellow-500">
                          <FaEdit size={14} />
                        </button>
                        <button onClick={() => handleDelete(i)} className="bg-red-500 text-white p-2 rounded hover:bg-red-600">
                          <FaTrash size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p><span className="font-medium">Sana:</span> {rec.date}</p>
                      <p><span className="font-medium">Izoh:</span> {rec.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
