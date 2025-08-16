import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../Container/Container";
import Information from "../Information/Information";

function Deliver() {
  const [delivererOrders, setDelivererOrders] = useState([]);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("delivererOrders");
    if (saved) {
      setDelivererOrders(JSON.parse(saved));
    }
  }, []);

  const toggleExpand = (idx) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  const handleDone = (idx) => {
    const completedOrder = delivererOrders[idx];

    const savedCompleted = JSON.parse(localStorage.getItem("completedOrders") || "[]");
    const updatedCompleted = [...savedCompleted, completedOrder];

    localStorage.setItem("completedOrders", JSON.stringify(updatedCompleted));

    const updated = delivererOrders.filter((_, i) => i !== idx);
    setDelivererOrders(updated);
    localStorage.setItem("delivererOrders", JSON.stringify(updated));

    // Navigate to Info page
    navigate("/info");
  };

  return (
    <section>
      <Container>
        <Information />

        {delivererOrders.length === 0 ? (
          <p className="text-center text-gray-600">Hozircha yetkaziladigan buyurtma yo‘q</p>
        ) : (
          <div className="max-w-xl mx-auto space-y-4">
            {delivererOrders.map((order, idx) => (
              <div
                key={idx}
                className="border border-purple-400 rounded-lg p-4 cursor-pointer bg-purple-50"
              >
                <div
                  onClick={() => toggleExpand(idx)}
                  className="flex justify-between items-center"
                >
                  <h3 className="font-semibold text-lg max-[430px]:text-[10px]">
                    Mijoz: {order.customer.name}
                  </h3>
                  <span className="text-purple-600 font-bold text-xl">
                    {expandedIdx === idx ? "−" : "+"}
                  </span>
                </div>

                {expandedIdx === idx && (
                  <div className="mt-4">
                    <p className="max-[430px]:text-[10px]">Telefon: {order.customer.phone}</p>
                    <p className="max-[430px]:text-[10px]">Manzil: {order.customer.address}</p>
                    <p>sana : {order.customer.date}</p>
                    

                    <ul className="list-disc list-inside mt-3 space-y-1">
                      {order.orders.map((book) => (
                        <li
                          key={book.id}
                          className="flex justify-between max-[430px]:flex flex-col gap-2 text-[10px]"
                        >
                          <span>
                            {book.type} — {book.count} dona, {book.size} m²
                          </span>
                          <span className="font-semibold">
                            {(book.price ?? 0).toLocaleString()} so'm
                          </span>
                          
                        </li>
                        
                      ))}
                    </ul>

                    <div className="mt-3 font-semibold text-right text-purple-700 max-[430px]:text-[10px]">
                      Umumiy narx:{" "}
                      {order.orders
                        .reduce((sum, book) => sum + Number(book.price ?? 0), 0)
                        .toLocaleString()}{" "}
                      so'm
                    </div>

                    <button
                      onClick={() => handleDone(idx)}
                      className="mt-4 bg-purple-700 text-white px-5 py-2 rounded hover:bg-purple-800 max-[430px]:text-[10px]"
                    >
                      Delivered (Tugatildi)
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

export default Deliver;
