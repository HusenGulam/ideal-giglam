import { useState } from "react";
import { FaDollarSign, FaPlus, FaEllipsisH } from "react-icons/fa";

function Addition() {
  const [showModal, setShowModal] = useState(false);
  const [kirimType, setKirimType] = useState("");

  const handleSave = () => {
    console.log("Kirim turi:", kirimType);
    setShowModal(false);
  };

  return (
    <section>
      <div className="Addition_general mt-[100px] h-[150px] items-center flex justify-around bg-[#4B0A7A] text-[#4B0A7A] p-[10px] rounded-[20px]">
        
        {/* Kirim */}
        <div
          onClick={() => setShowModal(true)}
          className="Addition_box cursor-pointer flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px]"
        >
          <FaDollarSign className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          <h1 className="text-[30px] font-bold">Kirim</h1>
        </div>

        {/* Chiqim */}
        <div className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px]">
          <FaDollarSign className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          <h1 className="text-[30px] font-bold">Chiqim</h1>
        </div>

        {/* Avans */}
        <div className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px]">
          <FaPlus className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          <h1 className="text-[30px] font-bold">Avans</h1>
        </div>

        {/* Batafsil */}
        <div className="Addition_box flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[15%] h-[80%] justify-center rounded-[20px]">
          <FaEllipsisH className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          <h1 className="text-[30px] font-bold">Batafsil</h1>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-[20px] w-[300px]">
            <h2 className="text-[24px] font-bold mb-4 text-center">Kirim qo‘shish</h2>

            <label className="block text-[16px] mb-2">Kirim turi:</label>
            <select
              value={kirimType}
              onChange={(e) => setKirimType(e.target.value)}
              className="w-full border p-2 rounded-[10px] mb-4"
            >
              <option value="">Tanlang...</option>
              <option value="naqd">Naqd</option>
              <option value="plastik">Plastik karta</option>
              <option value="bank">Bank o'tkazma</option>
            </select>

            <div className="flex justify-between">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded-[10px]"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleSave}
                className="bg-[#4B0A7A] text-white px-4 py-2 rounded-[10px]"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Addition;
