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

  const toggleDetails = () => {
    setDetailsOpen(!detailsOpen);
  };

  const selectOrder = (idx) => {
    setSelectedOrderIdx(idx);
    setSelectedBookIdx(null); 
    setDetailsOpen(false);
  };

  const selectBook = (bookIdx) => {
    setSelectedBookIdx(bookIdx);
  };

  const handleSizeChange = (bookIdx, newSize) => {
    if (selectedOrderIdx === null) return;
    const updated = [...ordersEditable];

    const sizeNum = Number(newSize);
    if (isNaN(sizeNum) || sizeNum < 0) return;

    updated[selectedOrderIdx].orders[bookIdx].size = sizeNum;

    const price = (sizeNum / 30) * 600000;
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
  const totalPrice = selectedOrder
  ? selectedOrder.orders.reduce((sum, o) => sum + Number(o.price || 0), 0)
  : 0;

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
                    className="cursor-pointer px-6 py-3 hover:bg-purple-300 border-b border-purple-300 last:border-0"
                    onClick={() => selectOrder(idx)}
                  >
                    Mijoz: {order.customer.name} — {order.customer.phone}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {selectedOrder && (
  <div className="max-w-xl mx-auto bg-purple-50 border border-purple-300 rounded p-4 mt-6">
    <h2 className="font-semibold text-lg mb-4">
      Mijoz: {selectedOrder.customer.name} — {selectedOrder.customer.phone}
    </h2>

    <ul className="space-y-3">
      {selectedOrder.orders.map((book, bookIdx) => (
        <li
          key={book.id}
          className={`flex justify-between items-center p-3 rounded cursor-pointer ${
            selectedBookIdx === bookIdx ? "bg-purple-300" : "bg-purple-200"
          }`}
          onClick={() => selectBook(bookIdx)}
        >
          <div>
            <p className="font-semibold">{book.type}</p>
            <p>{book.count} dona</p>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="number"
              min="0"
              className="w-20 p-1 rounded border border-purple-400"
              value={
                selectedBookIdx === bookIdx
                  ? ordersEditable[selectedOrderIdx].orders[bookIdx].size
                  : book.size
              }
              onChange={(e) => handleSizeChange(bookIdx, e.target.value)}
            />
            <span>m²</span>

            <span className="font-semibold ml-4">
              {(book.price ?? 0).toLocaleString()} so'm
            </span>
          </div>
        </li>
      ))}
    </ul>

    <div className="mt-4 font-semibold text-right text-purple-700">
      Umumiy narx:{" "}
      {selectedOrder.orders
        .reduce((sum, o) => sum + Number(o.price ?? 0), 0)
        .toLocaleString()}{" "}
      so'm
    </div>

    <button
      onClick={handleSend}
      className="mt-4 bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800"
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
