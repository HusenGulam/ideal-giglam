import { useState, useEffect } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

export default function AddOrder({ setOrders, onClose }) {
  const [orderList, setOrderList] = useState([
    { id: Date.now(), type: "", count: "", size: "", price: 0 },
  ]);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const totalPrice = orderList.reduce((sum, o) => sum + Number(o.price || 0), 0);

  const handleChange = (id, field, value) => {
    setOrderList((prev) =>
      prev.map((o) => {
        if (o.id === id) {
          if (field === "size") {
            const price = (Number(value) / 30) * 600000;
            return { ...o, size: value, price };
          }
          return { ...o, [field]: value };
        }
        return o;
      })
    );
  };

  const addItem = () => {
    setOrderList([
      ...orderList,
      { id: Date.now(), type: "", count: "", size: "", price: 0 },
    ]);
  };

  const removeItem = (id) => {
    setOrderList(orderList.filter((o) => o.id !== id));
  };

  const handleSubmit = () => {
    if (!customer.name || !customer.phone || !customer.address) {
      alert("Iltimos mijoz ma'lumotlarini to'ldiring!");
      return;
    }
    if (orderList.some((o) => !o.type || !o.count || !o.size)) {
      alert("Iltimos zakaz ma'lumotlarini to'ldiring!");
      return;
    }

    const newOrder = { customer, orders: orderList };

    setOrders((prev) => [...prev, newOrder]);

    const existingOrders = JSON.parse(localStorage.getItem("allOrders")) || [];
    existingOrders.push(newOrder);
    localStorage.setItem("allOrders", JSON.stringify(existingOrders));

    setCustomer({ name: "", phone: "", address: "" });
    setOrderList([{ id: Date.now(), type: "", count: "", size: "", price: 0 }]);

    alert("Zakazingiz qabul qilindi ✅");

    if (typeof onClose === "function") onClose();
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md max-w-xl mx-auto mt-4">
      <h2 className="text-xl font-bold mb-4">Yangi Zakaz</h2>

      <input
        type="text"
        placeholder="Mijoz ismi"
        className="border p-2 w-full mb-2"
        value={customer.name}
        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Telefon"
        className="border p-2 w-full mb-2"
        value={customer.phone}
        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
      />
      <input
        type="text"
        placeholder="Manzil"
        className="border p-2 w-full mb-4"
        value={customer.address}
        onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
      />

      {orderList.map((o) => (
        <div key={o.id} className="flex gap-2 mb-2">
          <select
            className="border p-2 flex-1"
            value={o.type}
            onChange={(e) => handleChange(o.id, "type", e.target.value)}
          >
            <option value="">Zakaz turi</option>
            <option value="gilam">Gilam</option>
            <option value="parda">Parda</option>
            <option value="adyol">Adyol</option>
          </select>
          <input
            type="number"
            placeholder="Soni"
            className="border p-2 w-20"
            value={o.count}
            onChange={(e) => handleChange(o.id, "count", e.target.value)}
          />
          <input
            type="number"
            placeholder="O'lchami (m²)"
            className="border p-2 w-28"
            value={o.size}
            onChange={(e) => handleChange(o.id, "size", e.target.value)}
          />
          <input
            type="number"
            className="border p-2 w-28 bg-gray-100"
            value={o.price}
            readOnly
          />
          <button
            className="bg-red-500 text-white p-2 rounded"
            onClick={() => removeItem(o.id)}
          >
            <FaTrash />
          </button>
        </div>
      ))}

      <div className="text-right font-semibold text-lg mt-4">
        Umumiy narx: {totalPrice.toLocaleString()} so'm
      </div>

      <button
        onClick={addItem}
        className="bg-green-600 text-white p-2 rounded flex items-center gap-1 mt-2"
      >
        <FaPlus /> Zakaz qo'shish
      </button>

      <button
        onClick={handleSubmit}
        className="bg-purple-800 text-white p-2 rounded w-full mt-4"
      >
        Yuborish
      </button>
    </div>
  );
}
