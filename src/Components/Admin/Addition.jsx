import { useState, useEffect, useMemo } from "react";
import { FaDollarSign, FaPlus, FaEllipsisH } from "react-icons/fa";
import { Link } from "react-router-dom";

function Addition() {
  const [showKirimModal, setShowKirimModal] = useState(false);
  const [showChiqimModal, setShowChiqimModal] = useState(false);
  const [showAvansModal, setShowAvansModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const [kirimAmount, setKirimAmount] = useState("");
  const [chiqimAmount, setChiqimAmount] = useState("");
  const [avansAmount, setAvansAmount] = useState("");
  const [avansReceiver, setAvansReceiver] = useState("");

  // Ro'yxatlar
  const [kirimList, setKirimList] = useState([]);
  const [chiqimList, setChiqimList] = useState([]);
  const [avansList, setAvansList] = useState([]);

  const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

  // LocalStorage dan ma'lumotni olish
  useEffect(() => {
    const now = Date.now();

    const load = (key) => {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      // Faqat 1 hafta ichidagi yozuvlar
      return saved.filter(i => now - i.date < ONE_WEEK);
    };

    setKirimList(load("kirimList"));
    setChiqimList(load("chiqimList"));
    setAvansList(load("avansList"));
  }, []);

  // LocalStorage ga saqlash
  useEffect(() => {
    localStorage.setItem("kirimList", JSON.stringify(kirimList));
    localStorage.setItem("chiqimList", JSON.stringify(chiqimList));
    localStorage.setItem("avansList", JSON.stringify(avansList));
  }, [kirimList, chiqimList, avansList]);

  const handleSaveKirim = () => {
    const amount = Number(kirimAmount || 0);
    if (!amount) return;
    const newItem = { id: Date.now(), amount, date: Date.now() };
    setKirimList(prev => [newItem, ...prev]);
    setShowKirimModal(false);
    setKirimAmount("");
  };

  const handleSaveChiqim = () => {
    const amount = Number(chiqimAmount || 0);
    if (!amount) return;
    const newItem = { id: Date.now(), amount, date: Date.now() };
    setChiqimList(prev => [newItem, ...prev]);
    setShowChiqimModal(false);
    setChiqimAmount("");
  };

  const handleSaveAvans = () => {
    const amount = Number(avansAmount || 0);
    if (!amount || !avansReceiver.trim()) return;
    const newItem = { id: Date.now(), amount, receiver: avansReceiver.trim(), date: Date.now() };
    setAvansList(prev => [newItem, ...prev]);
    setShowAvansModal(false);
    setAvansAmount("");
    setAvansReceiver("");
  };

  // Hisob-kitoblar
  const totals = useMemo(() => {
    const kirim = kirimList.reduce((s, i) => s + i.amount, 0);
    const chiqim = chiqimList.reduce((s, i) => s + i.amount, 0);
    const avans = avansList.reduce((s, i) => s + i.amount, 0);
    return { kirim, chiqim, avans, balance: kirim - (chiqim + avans) };
  }, [kirimList, chiqimList, avansList]);

  // Barcha yozuvlarni birlashtirish
  const merged = useMemo(() => {
    const a = kirimList.map(x => ({ ...x, type: "Kirim" }));
    const b = chiqimList.map(x => ({ ...x, type: "Chiqim" }));
    const c = avansList.map(x => ({ ...x, type: "Avans" }));
    return [...a, ...b, ...c].sort((m, n) => n.date - m.date);
  }, [kirimList, chiqimList, avansList]);

  const fmt = (n) => n.toLocaleString("uz-UZ");

  return (
    <section>
      <div className="Addition_general mt-[100px] min-h-[150px] flex flex-wrap gap-4 justify-around bg-[#4B0A7A] p-[10px] rounded-[20px]">
        {/* Kirim */}
        <div
          onClick={() => setShowKirimModal(true)}
          className="Addition_box cursor-pointer flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[45%] max-[300px]:w-[100%] sm:w-[22%] max-[170px]:h-[70px] h-[120px] sm:h-[80%] justify-center rounded-[20px]"
        >
          <Link to="/kirim">
              <FaDollarSign className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full max-[170px]:text-[20px]" />
          </Link>
          <Link to="/kirim">
                <h1 className="text-[24px] sm:text-[30px] font-bold max-[170px]:text-[15px]">Kirim</h1>
          </Link>
        </div>

        {/* Chiqim */}
        <div
          onClick={() => setShowChiqimModal(true)}
          className="Addition_box cursor-pointer flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[45%] max-[300px]:w-[100%] sm:w-[22%] max-[170px]:h-[70px] h-[120px] sm:h-[80%] justify-center rounded-[20px]"
        >
          <Link to="/chiqim">
             <FaDollarSign className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          </Link>
          <Link to="/chiqim">
            <h1 className="text-[24px] sm:text-[30px] font-bold max-[170px]:text-[15px]">Chiqim</h1>
          </Link>
        </div>

        {/* Avans */}
        <div
          onClick={() => setShowAvansModal(true)}
          className="Addition_box cursor-pointer flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[45%] max-[300px]:w-[100%] sm:w-[22%] max-[170px]:h-[70px] h-[120px] sm:h-[80%] justify-center rounded-[20px]"
        >
          <Link to="/avans">
            <FaPlus className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          </Link>
          <Link to="avans">
            <h1 className="text-[24px] sm:text-[30px] font-bold max-[170px]:text-[15px]">Avans</h1>
          </Link>
        </div>

        {/* Batafsil */}
        <div
          onClick={() => setShowDetailModal(true)}
          className="Addition_box cursor-pointer flex flex-col gap-1 items-center bg-[#fff] p-[10px] w-[45%] sm:w-[22%] max-[300px]:w-[100%] h-[120px] max-[170px]:h-[70px] sm:h-[80%] justify-center rounded-[20px]"
        >
          <Link to="/batafsil">
            <FaEllipsisH className="text-[35px] bg-[#4B0A7A] text-[#fff] p-1 rounded-full" />
          </Link>
          <Link to="/batafsil">
            <h1 className="text-[24px] sm:text-[30px] font-bold max-[170px]:text-[15px]">Batafsil</h1>
          </Link>
        </div>
      </div>

    </section>
  );
}

export default Addition;
