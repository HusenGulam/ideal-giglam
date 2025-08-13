import React, { useState, useRef, useEffect } from "react";

function Allbook() {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [orders, setOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const [packerOrders, setPackerOrders] = useState([]);

  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const savedCompleted = JSON.parse(localStorage.getItem("completedOrders") || "[]");
    setCompletedOrders(savedCompleted);

    const savedAll = JSON.parse(localStorage.getItem("allOrders") || "[]");
    setAllOrders(savedAll);

    const savedPacker = JSON.parse(localStorage.getItem("packerOrders") || "[]");
    setPackerOrders(savedPacker);
  }, []);

  const openModal = (title, type) => {
    let selectedOrders = [];

    if (type === "tugallangan") {
      selectedOrders = completedOrders.map((o, idx) => ({
        id: idx,
        name: o.customer.name,
        summa:
          o.orders.reduce((sum, item) => sum + Number(item.price || 0), 0).toLocaleString() +
          " so'm",
      }));
    } else if (type === "hammasi") {
      selectedOrders = allOrders.map((o, idx) => ({
        id: idx,
        name: o.customer.name,
        summa:
          o.orders.reduce((sum, item) => sum + Number(item.price || 0), 0).toLocaleString() +
          " so'm",
      }));
    } else if (type === "qadoqlanayotgan") {
      selectedOrders = packerOrders.map((o, idx) => ({
        id: idx,
        name: o.customer.name,
        summa:
          o.orders.reduce((sum, item) => sum + Number(item.price || 0), 0).toLocaleString() +
          " so'm",
      }));
    }

    setOrders(selectedOrders);
    setModalTitle(title);
    setShowModal(true);
  };

  const boxes = [
    {
      title: `Tugallangan (${completedOrders.length})`,
      sum: completedOrders
        .reduce((sum, o) => sum + o.orders.reduce((s, item) => s + Number(item.price || 0), 0), 0)
        .toLocaleString(),
      modalType: "tugallangan",
      buttonTextColor: "#4B0A7A",
    },
    {
      title: `Yuvilayotgan Zakazlar (${allOrders.length})`,
      sum: allOrders
        .reduce((sum, o) => sum + o.orders.reduce((s, item) => s + Number(item.price || 0), 0), 0)
        .toLocaleString(),
      modalType: "hammasi",
      buttonTextColor: "#6B21A8",
    },
    {
      title: `Qadoqlanayotgan (${packerOrders.length})`,
      sum: packerOrders
        .reduce((sum, o) => sum + o.orders.reduce((s, item) => s + Number(item.price || 0), 0), 0)
        .toLocaleString(),
      modalType: "qadoqlanayotgan",
      buttonTextColor: "#4B0A7A",
    },
  ];

  // Slide right
  const slideRight = () => {
    setCurrentIndex((prev) => (prev + 1) % boxes.length);
  };

  // Slide left
  const slideLeft = () => {
    setCurrentIndex((prev) => (prev - 1 + boxes.length) % boxes.length);
  };

  return (
    <section className="mt-[100px]">
      {/* Desktop layout */}
      <div className="hidden lg:flex justify-between gap-4">
        {boxes.map((box, idx) => (
          <OrderBox
            key={idx}
            title={box.title}
            sum={box.sum}
            buttonText="Batafsil"
            onClick={() => openModal(`${box.title} Zakazlar`, box.modalType)}
            textColor="#fff"
            bgColor="#4B0A7A"
            buttonBg="#fff"
            buttonTextColor={box.buttonTextColor}
          />
        ))}
      </div>

      {/* Mobile slider */}
      <div className="lg:hidden relative overflow-hidden w-full">
        <div
          className="flex transition-transform duration-500 ease-in-out gap-5"
          ref={sliderRef}
          style={{ transform: `translateX(-${currentIndex * 270}px)` }} // 250px width + 20px gap
        >
          {[...boxes, ...boxes].map((box, idx) => (
            <OrderBox
              key={idx}
              title={box.title}
              sum={box.sum}
              buttonText="Batafsil"
              onClick={() => openModal(`${box.title} Zakazlar`, box.modalType)}
              textColor="#fff"
              bgColor="#4B0A7A"
              buttonBg="#fff"
              buttonTextColor={box.buttonTextColor}
              width="w-[250px]"
            />
          ))}
        </div>

        {/* Buttons */}
        <button
          onClick={slideLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#4B0A7A] text-white p-2 rounded-full z-10"
        >
          {"<"}
        </button>
        <button
          onClick={slideRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#4B0A7A] text-white p-2 rounded-full z-10"
        >
          {">"}
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 px-4">
          <div className="bg-white rounded-[20px] p-6 w-full max-w-[400px]">
            <h2 className="text-[10px] sm:text-[22px] md:text-[24px] font-bold text-[#4B0A7A] mb-4">
              {modalTitle}
            </h2>
            <ul className="space-y-2">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="border border-gray-300 rounded-lg p-2 flex justify-between text-[10px] sm:text-[16px]"
                >
                  <span>{order.name}</span>
                  <span>{order.summa}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 bg-[#4B0A7A] text-white px-4 py-2 rounded-lg w-full text-[9px] sm:text-[18px]"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function OrderBox({
  title,
  sum,
  buttonText,
  onClick,
  textColor,
  bgColor,
  buttonBg,
  buttonTextColor,
  width,
}) {
  return (
    <div
      className={`${width || "w-[30%]"} flex-shrink-0 flex flex-col items-center gap-2 p-[20px] rounded-[20px] max-[330px]:w-[100%]`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <h1 className="text-[13px] sm:text-[10px] md:text-[15px] text-center leading-snug">
        {title}
      </h1>
      <h1 className="text-[13px] sm:text-[15px] md:text-[20px] font-semibold text-center">
        {sum} So'm
      </h1>
      <button
        onClick={onClick}
        className="text-[8px] sm:text-[10px] md:text-[20px] p-[7px] rounded-[10px] w-[80%] font-medium"
        style={{ backgroundColor: buttonBg, color: buttonTextColor }}
      >
        {buttonText}
      </button>
    </div>
  );
}

export default Allbook;
