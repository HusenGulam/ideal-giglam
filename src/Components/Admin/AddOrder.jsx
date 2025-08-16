import { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

export default function AddOrder({ setOrders, onClose }) {
  const [orderList, setOrderList] = useState([
    { id: Date.now(), type: "", count: "", length: "", width: "", size: 0, price: 0 },
  ]);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    date: "", // ✅ Sana qo‘shildi
  });

  const totalPrice = orderList.reduce(
    (sum, o) => sum + Number(o.price || 0) * Number(o.count || 1),
    0
  );

  const handleChange = (id, field, value) => {
    setOrderList((prev) =>
      prev.map((o) => {
        if (o.id === id) {
          let updatedOrder = { ...o, [field]: value };

          const length = Number(field === "length" ? value : o.length || 0);
          const width = Number(field === "width" ? value : o.width || 0);
          const count = Number(o.count || 1);
          const size = length * width;
          const price = (size / 30) * 600000 * count;

          updatedOrder = { ...updatedOrder, size, price };
          return updatedOrder;
        }
        return o;
      })
    );
  };

  const handleCountChange = (id, value) => {
    setOrderList((prev) =>
      prev.map((o) => {
        if (o.id === id) {
          const count = Number(value || 0);
          const size = Number(o.size || 0);
          const price = (size / 30) * 600000 * count;
          return { ...o, count, price };
        }
        return o;
      })
    );
  };

  const addItem = () => {
    setOrderList([
      ...orderList,
      { id: Date.now(), type: "", count: "", length: "", width: "", size: 0, price: 0 },
    ]);
  };

  const removeItem = (id) => {
    setOrderList(orderList.filter((o) => o.id !== id));
  };

  const handleSubmit = () => {
    if (!customer.name || !customer.phone || !customer.address || !customer.date) {
      alert("Iltimos mijoz ma'lumotlarini va sanani to'ldiring!");
      return;
    }
    if (orderList.some((o) => !o.type || !o.count || !o.length || !o.width)) {
      alert("Iltimos zakaz ma'lumotlarini to'ldiring!");
      return;
    }

    const newOrder = { customer, orders: orderList };

    setOrders((prev) => [...prev, newOrder]);

    const existingOrders = JSON.parse(localStorage.getItem("allOrders")) || [];
    existingOrders.push(newOrder);
    localStorage.setItem("allOrders", JSON.stringify(existingOrders));

    setCustomer({ name: "", phone: "", address: "", date: "" });
    setOrderList([
      { id: Date.now(), type: "", count: "", length: "", width: "", size: 0, price: 0 },
    ]);

    alert("Zakazingiz qabul qilindi ✅");

    if (typeof onClose === "function") onClose();
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md max-w-xl mx-auto mt-4">
      <h2 className="text-xl font-bold mb-4 text-center md:text-left">Yangi Zakaz</h2>

      <div className="flex flex-col gap-2 mb-4">
        <input
          type="text"
          placeholder="Mijoz ismi"
          className="border p-2 w-full rounded"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Telefon"
          className="border p-2 w-full rounded"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
        />
        <input
          type="text"
          placeholder="Manzil"
          className="border p-2 w-full rounded"
          value={customer.address}
          onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
        />
        <input
          type="date" // ✅ Sana input
          className="border p-2 w-full rounded"
          value={customer.date}
          onChange={(e) => setCustomer({ ...customer, date: e.target.value })}
        />
      </div>

      {orderList.map((o) => (
        <div
          key={o.id}
          className="flex flex-col sm:flex-row gap-2 mb-2 items-start sm:items-center"
        >
          <select
            className="border p-2 flex-1 rounded"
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
            className="border p-2 w-full sm:w-20 rounded"
            value={o.count}
            onChange={(e) => handleCountChange(o.id, e.target.value)}
          />

          <input
            type="number"
            placeholder="Bo'yi (m)"
            className="border p-2 w-full sm:w-24 rounded"
            value={o.length}
            onChange={(e) => handleChange(o.id, "length", e.target.value)}
          />
          <input
            type="number"
            placeholder="Eni (m)"
            className="border p-2 w-full sm:w-24 rounded"
            value={o.width}
            onChange={(e) => handleChange(o.id, "width", e.target.value)}
          />

          <input
            type="number"
            className="border p-2 w-full sm:w-28 bg-gray-100 rounded"
            value={o.size.toFixed(2)}
            readOnly
          />
          <span className="w-full sm:w-auto font-semibold text-center">
            {o.price.toLocaleString()} so'm
          </span>

          <button
            className="bg-red-500 text-white p-2 rounded flex-shrink-0"
            onClick={() => removeItem(o.id)}
          >
            <FaTrash />
          </button>
        </div>
      ))}

      <div className="text-right font-semibold text-lg mt-4">
        Umumiy narx: {totalPrice.toLocaleString()} so'm
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mt-2">
        <button
          onClick={addItem}
          className="bg-green-600 text-white p-2 rounded flex items-center justify-center gap-1 flex-1"
        >
          <FaPlus /> Zakaz qo'shish
        </button>

        <button
          onClick={handleSubmit}
          className="bg-purple-800 text-white p-2 rounded flex-1"
        >
          Yuborish
        </button>
      </div>
    </div>
  );
}
