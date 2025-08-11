import React, { useState } from "react";
import Container from "../Container/Container";

function Allbook() {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [orders, setOrders] = useState([]);

  // Misol uchun ma'lumotlar
  const data = {
    tugallangan: [
      { id: 1, name: "Zakaz 1", summa: "100,000 so'm" },
      { id: 2, name: "Zakaz 2", summa: "200,000 so'm" },
    ],
    yuvishda: [
      { id: 3, name: "Zakaz 3", summa: "150,000 so'm" },
      { id: 4, name: "Zakaz 4", summa: "300,000 so'm" },
    ],
    qadoqlashda: [
      { id: 5, name: "Zakaz 5", summa: "250,000 so'm" },
      { id: 6, name: "Zakaz 6", summa: "400,000 so'm" },
    ],
  };

  const openModal = (title, type) => {
    setModalTitle(title);
    setOrders(data[type]);
    setShowModal(true);
  };

  return (
    <section>
      <div className="Allbook_general mt-[100px] flex justify-between">
        <div className="Allbook_box bg-[#4B0A7A] text-[#fff] p-[20px] rounded-[20px] w-[33%] flex flex-col items-center gap-2">
          <h1 className="text-[25px]">Tugallangan (10)</h1>
          <h1 className="text-[30px]">1,000,000 So'm</h1>
          <button
            onClick={() => openModal("Tugallangan Zakazlar", "tugallangan")}
            className="text-[20px] bg-[#fff] text-[#4B0A7A] p-[7px] w-[80%] rounded-[10px]"
          >
            Batafsil
          </button>
        </div>

        <div className="Allbook_box bg-[#4B0A7A] text-[#fff] p-[20px] rounded-[20px] w-[33%] flex flex-col items-center gap-2">
          <h1 className="text-[25px]">Yuvishda (10)</h1>
          <h1 className="text-[30px]">1,000,000 So'm</h1>
          <button
            onClick={() => openModal("Yuvishda Zakazlar", "yuvishda")}
            className="text-[20px] bg-[#fff] text-[#4B0A7A] p-[7px] w-[80%] rounded-[10px]"
          >
            Batafsil
          </button>
        </div>

        <div className="Allbook_box bg-[#4B0A7A] text-[#fff] p-[20px] rounded-[20px] w-[33%] flex flex-col items-center gap-2">
          <h1 className="text-[25px]">Qadoqlashda (10)</h1>
          <h1 className="text-[30px]">1,000,000 So'm</h1>
          <button
            onClick={() => openModal("Qadoqlashda Zakazlar", "qadoqlashda")}
            className="text-[20px] bg-[#fff] text-[#4B0A7A] p-[7px] w-[80%] rounded-[10px]"
          >
            Batafsil
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-[20px] p-6 w-[400px]">
            <h2 className="text-[24px] font-bold text-[#4B0A7A] mb-4">{modalTitle}</h2>
            <ul className="space-y-2">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="border border-gray-300 rounded-lg p-2 flex justify-between"
                >
                  <span>{order.name}</span>
                  <span>{order.summa}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 bg-[#4B0A7A] text-white px-4 py-2 rounded-lg w-full"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Allbook;
