import { useEffect, useState } from "react";
import Container from "../Container/Container";
import Information from "../Information/Information";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function Packer() {
  const [packerOrders, setPackerOrders] = useState([]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedOrderIdx, setSelectedOrderIdx] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("packerOrders");
    if (saved) {
      setPackerOrders(JSON.parse(saved));
    }
  }, []);

  const toggleDetails = () => {
    setDetailsOpen(!detailsOpen);
    if (detailsOpen) {
      setSelectedOrderIdx(null);
    }
  };

  const selectOrder = (idx) => {
    setSelectedOrderIdx(idx);
    setDetailsOpen(false);
  };

  const handleSendToDeliverer = () => {
    if (selectedOrderIdx === null) return;

    const orderToMove = packerOrders[selectedOrderIdx];

    const existingDelivererOrders =
      JSON.parse(localStorage.getItem("delivererOrders")) || [];
    const updatedDelivererOrders = [...existingDelivererOrders, orderToMove];
    localStorage.setItem("delivererOrders", JSON.stringify(updatedDelivererOrders));

    const updatedPackerOrders = packerOrders.filter(
      (_, idx) => idx !== selectedOrderIdx
    );
    setPackerOrders(updatedPackerOrders);
    localStorage.setItem("packerOrders", JSON.stringify(updatedPackerOrders));

    setSelectedOrderIdx(null);
    alert("Buyurtma deliverer sahifasiga yuborildi!");
  };

  const selectedOrder =
    selectedOrderIdx !== null ? packerOrders[selectedOrderIdx] : null;

  return (
    <section className="px-2 sm:px-0">
      <Container>
        <Information />

        <button
          onClick={toggleDetails}
          className="w-full max-w-xl mx-auto bg-purple-700 text-white px-6 py-4 rounded flex justify-between items-center font-semibold mt-6"
        >
          <span>Batafsil</span>
          {detailsOpen ? <FaChevronUp /> : <FaChevronDown />}
        </button>

        {detailsOpen && (
          <div className="max-w-xl mx-auto bg-purple-100 rounded-b-lg border border-t-0 border-purple-700 mt-0">
            {packerOrders.length === 0 ? (
              <p className="p-4 text-center text-gray-600">Buyurtma yo‘q</p>
            ) : (
              <ul>
                {packerOrders.map((order, idx) => (
                  <li
                    key={idx}
                    className="cursor-pointer px-6 py-3 hover:bg-purple-300 border-b border-purple-300 last:border-0"
                    onClick={() => selectOrder(idx)}
                  >
                    Mijoz: {order.customer.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {selectedOrder && (
          <div className="max-w-xl mx-auto bg-purple-50 border border-purple-300 rounded p-4 mt-6">
            <h2 className="font-semibold text-lg mb-4 max-[350px]:text-[12px]">
              Mijoz: {selectedOrder.customer.name}
            </h2>

            <ul className="space-y-3 max-[300px]:w-[100%]">
              {selectedOrder.orders.map((book) => (
                <li
                  key={book.id}
                  className="flex justify-between items-center p-3 rounded bg-purple-200 max-[500px]:flex-col max-[500px]:items-start max-[500px]:gap-2 max-[350px]:text-[12px]"
                >
                  <div className="w-full max-[500px]:mb-2">
                    <p className="font-semibold">{book.type}</p>
                    <p>{book.count} dona</p>
                     sana : {selectedOrder.customer.date}
                  </div>

                  <div className="flex items-center gap-4 max-[500px]:w-full max-[500px]:justify-between max-[350px]:flex-col max-[350px]:items-start max-[350px]:gap-1">
                    <input
                      type="number"
                      value={book.size}
                      readOnly
                      className="w-20 p-1 rounded border border-purple-400 bg-gray-200 cursor-not-allowed max-[500px]:w-16 max-[350px]:p-0"
                    />
                    <span>m²</span>

                    <span className="font-semibold ml-4 max-[500px]:ml-0 max-[350px]:text-[8px]">
                      {(book.price ?? 0).toLocaleString()} so'm
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 font-semibold text-right text-purple-700 max-[500px]:text-left max-[350px]:text-[12px]">
              Umumiy narx:{" "}
              {selectedOrder.orders
                .reduce((sum, o) => sum + Number(o.price ?? 0), 0)
                .toLocaleString()}{" "}
              so'm
            </div>

            <button
              onClick={handleSendToDeliverer}
              className="mt-4 bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800 w-full max-[350px]:text-[10px]"
            >
              Yuborish (Deliverer ga)
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}

export default Packer;
