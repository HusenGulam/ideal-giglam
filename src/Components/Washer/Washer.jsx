import { useEffect, useState } from "react";
import Container from "../Container/Container";
import Information from "../Information/Information";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function Washer() {
  const [ordersEditable, setOrdersEditable] = useState([]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedOrderIdx, setSelectedOrderIdx] = useState(null);
  const [selectedBookIdx, setSelectedBookIdx] = useState(null);

  useEffect(() => {
    const savedOrders = localStorage.getItem("allOrders");
    if (savedOrders) {
      const parsed = JSON.parse(savedOrders);
      setOrdersEditable(JSON.parse(JSON.stringify(parsed)));
    }
  }, []);

  const toggleDetails = () => setDetailsOpen(!detailsOpen);

  const selectOrder = (idx) => {
    setSelectedOrderIdx(idx);
    setSelectedBookIdx(null);
    setDetailsOpen(false);
  };

  const selectBook = (bookIdx) => setSelectedBookIdx(bookIdx);

  const handleSizeChange = (bookIdx, newSize) => {
    if (selectedOrderIdx === null) return;
    const updated = [...ordersEditable];

    const sizeNum = Number(newSize);
    if (isNaN(sizeNum) || sizeNum < 0) return;

    updated[selectedOrderIdx].orders[bookIdx].size = sizeNum;

    const count = Number(updated[selectedOrderIdx].orders[bookIdx].count || 1);
    const price = (sizeNum / 30) * 600000 * count;
    updated[selectedOrderIdx].orders[bookIdx].price = price;

    setOrdersEditable(updated);
  };

  const handleCountChange = (bookIdx, newCount) => {
    if (selectedOrderIdx === null) return;
    const updated = [...ordersEditable];

    const countNum = Number(newCount);
    if (isNaN(countNum) || countNum < 0) return;

    updated[selectedOrderIdx].orders[bookIdx].count = countNum;

    const size = Number(updated[selectedOrderIdx].orders[bookIdx].size || 0);
    const price = (size / 30) * 600000 * countNum;
    updated[selectedOrderIdx].orders[bookIdx].price = price;

    setOrdersEditable(updated);
  };

  const handleSend = () => {
    if (selectedOrderIdx === null) return;

    const orderToMove = ordersEditable[selectedOrderIdx];

    const existingPackerOrders = JSON.parse(localStorage.getItem("packerOrders")) || [];
    const updatedPackerOrders = [...existingPackerOrders, orderToMove];
    localStorage.setItem("packerOrders", JSON.stringify(updatedPackerOrders));

    const updatedOrders = ordersEditable.filter((_, idx) => idx !== selectedOrderIdx);
    setOrdersEditable(updatedOrders);
    localStorage.setItem("allOrders", JSON.stringify(updatedOrders));

    setSelectedOrderIdx(null);
    setSelectedBookIdx(null);

    alert("Buyurtma packer sahifasiga yuborildi!");
  };

  const selectedOrder = selectedOrderIdx !== null ? ordersEditable[selectedOrderIdx] : null;

  return (
    <section>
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
            {ordersEditable.length === 0 ? (
              <p className="p-4 text-center text-gray-600">Buyurtma yo‘q</p>
            ) : (
              <ul>
                {ordersEditable.map((order, idx) => (
                  <li
                    key={idx}
                    className="cursor-pointer px-4 sm:px-6 py-3 hover:bg-purple-300 border-b border-purple-300 last:border-0"
                    onClick={() => selectOrder(idx)}
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                      <span className="font-semibold text-sm sm:text-base">
                        Mijoz: {order.customer.name}
                      </span>
                      <span className="text-sm sm:text-base">{order.customer.phone}</span>
                      <span className="text-sm sm:text-base">
                        Sana: {order.customer.date}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {selectedOrder && (
          <div className="max-w-xl mx-auto bg-purple-50 border border-purple-300 rounded p-4 mt-6">
            <h2 className="font-semibold text-lg mb-4 max-[300px]:text-[12px]">
              Mijoz: {selectedOrder.customer.name} — {selectedOrder.customer.phone} {" "} <br />
              sana : {selectedOrder.customer.date}
            </h2>

            <ul className="space-y-3">
              {selectedOrder.orders.map((book, bookIdx) => (
                <li
                  key={book.id}
                  className={`flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 rounded cursor-pointer gap-2 sm:gap-4 max-[300px]:text-[12px] ${
                    selectedBookIdx === bookIdx ? "bg-purple-300" : "bg-purple-200"
                  }`}
                  onClick={() => selectBook(bookIdx)}
                >
                  <div className="flex flex-col">
                    <p className="font-semibold">{book.type}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <input
                        type="number"
                        min="0"
                        className="w-full sm:w-16 p-1 rounded border border-purple-400"
                        value={
                          selectedBookIdx === bookIdx
                            ? ordersEditable[selectedOrderIdx].orders[bookIdx].count
                            : book.count
                        }
                        onChange={(e) => handleCountChange(bookIdx, e.target.value)}
                      />
                      <span>dona</span>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <input
                        type="number"
                        min="0"
                        className="w-full sm:w-20 p-1 rounded border border-purple-400"
                        value={
                          selectedBookIdx === bookIdx
                            ? ordersEditable[selectedOrderIdx].orders[bookIdx].size
                            : book.size
                        }
                        onChange={(e) => handleSizeChange(bookIdx, e.target.value)}
                      />
                      <span>m²</span>
                    </div>
                    <span className="font-semibold">
                      {(book.price ?? 0).toLocaleString()} so'm
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 font-semibold text-right text-purple-700 max-[300px]:text-[10px]">
              Umumiy narx:{" "}
              {selectedOrder.orders
                .reduce((sum, o) => sum + Number(o.price ?? 0), 0)
                .toLocaleString()}{" "}
              so'm
            </div>

            <button
              onClick={handleSend}
              className="mt-4 w-full sm:w-auto bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800 max-[300px]:text-[8px]"
            >
              O'lchamni Saqlash va Yuborish
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}

export default Washer;
