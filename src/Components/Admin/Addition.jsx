import { useState } from "react";
import { FaDollarSign, FaPlus, FaEllipsisH } from "react-icons/fa";

function Addition() {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [amount, setAmount] = useState("");
  const [toPerson, setToPerson] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  const handleOpenModal = (type) => {
    setModalType(type);
    setAmount("");
    setToPerson("");
    setShowModal(true);
  };

  const handleSave = () => {
    const newTransaction = {
      type: modalType,
      amount,
      to: modalType === "Avans" ? toPerson : null,
      date: new Date().toLocaleString(),
    };
    setTransactions([...transactions, newTransaction]);
    setShowModal(false);
  };

  return (
    <section>
      {/* Asosiy boxlar */}
      <div className="Addition_general mt-[100px] h-[150px] items-center flex justify-around bg-[#4B0A7A] text-[#4B0A7A] p-[10px] rounded-[20px]">
        <div
          className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px] cursor-pointer"
          onClick={() => handleOpenModal("Kirim")}
        >
          <FaDollarSign className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-[100%]" />
          <h1 className="text-[30px] font-bold">Kirim</h1>
        </div>

        <div
          className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px] cursor-pointer"
          onClick={() => handleOpenModal("Chiqim")}
        >
          <FaDollarSign className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-[100%]" />
          <h1 className="text-[30px] font-bold">Chiqim</h1>
        </div>

        <div
          className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px] cursor-pointer"
          onClick={() => handleOpenModal("Avans")}
        >
          <FaPlus className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-[100%]" />
          <h1 className="text-[30px] font-bold">Avans</h1>
        </div>

        <div
          className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px] cursor-pointer"
          onClick={() => setShowDetails(true)}
        >
          <FaEllipsisH className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-[100%]" />
          <h1 className="text-[30px] font-bold">Batafsil</h1>
        </div>
      </div>

      {/* Modal: Kirim/Chiqim/Avans */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[300px]">
            <h2 className="text-xl font-bold mb-4">{modalType} kiritish</h2>
            <input
              type="number"
              placeholder="Summa"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border p-2 rounded w-full mb-3"
            />
            {modalType === "Avans" && (
              <input
                type="text"
                placeholder="Kimga"
                value={toPerson}
                onChange={(e) => setToPerson(e.target.value)}
                className="border p-2 rounded w-full mb-3"
              />
            )}
            <div className="flex justify-between">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleSave}
                className="bg-[#4B0A7A] text-white px-4 py-2 rounded"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Batafsil */}
      {showDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[400px] max-h-[500px] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Batafsil ma’lumotlar</h2>
            {transactions.length === 0 ? (
              <p>Hozircha ma’lumot yo‘q</p>
            ) : (
              <ul className="space-y-2">
                {transactions.map((t, i) => (
                  <li
                    key={i}
                    className="border p-2 rounded flex justify-between items-center"
                  >
                    <div>
                      <p className="font-bold">{t.type}</p>
                      <p>{t.amount} so‘m</p>
                      {t.to && <p>Kimga: {t.to}</p>}
                      <p className="text-sm text-gray-500">{t.date}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <button
              onClick={() => setShowDetails(false)}
              className="mt-4 bg-[#4B0A7A] text-white px-4 py-2 rounded"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Addition;
