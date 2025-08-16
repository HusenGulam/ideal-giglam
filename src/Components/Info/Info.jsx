import React, { useEffect, useState } from "react";
import Container from "../Container/Container";
import Information from "../Information/Information";
import { FaChevronLeft, FaChevronRight, FaEdit, FaTrash, FaCheck, FaUser, FaPhone, FaMapMarkerAlt, FaShoppingCart, FaMoneyBillWave, FaCalendar } from "react-icons/fa";

function Info() {
  const [washerOrders, setWasherOrders] = useState([]);
  const [packerOrders, setPackerOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [editingIdx, setEditingIdx] = useState(null);
  const [editedCustomer, setEditedCustomer] = useState({ name: "", phone: "", address: "" });
  const [currentSlide, setCurrentSlide] = useState(0);

  // Load orders from localStorage
  useEffect(() => {
    const washer = JSON.parse(localStorage.getItem("allOrders") || "[]");
    const packer = JSON.parse(localStorage.getItem("packerOrders") || "[]");
    const completed = JSON.parse(localStorage.getItem("completedOrders") || "[]");
    setWasherOrders(washer);
    setPackerOrders(packer);
    setCompletedOrders(completed);
  }, []);

  // Slider controls
  const slides = [
    { id: 0, title: "Yuvilayotgan zakazlar", color: "from-blue-500 to-cyan-500" },
    { id: 1, title: "Qadoqlanayotgan zakazlar", color: "from-orange-500 to-yellow-500" },
    { id: 2, title: "Tugallangan zakazlar", color: "from-green-500 to-emerald-500" }
  ];
  
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // Edit / Delete for completed orders
  const handleDelete = (idx) => {
    if (window.confirm("Rostdan o'chirmoqchimisiz?")) {
      const updated = completedOrders.filter((_, i) => i !== idx);
      setCompletedOrders(updated);
      localStorage.setItem("completedOrders", JSON.stringify(updated));
    }
  };

  const handleEdit = (idx) => {
    setEditingIdx(idx);
    setEditedCustomer({ ...completedOrders[idx].customer });
  };

  const saveEdit = () => {
    const updatedOrders = [...completedOrders];
    updatedOrders[editingIdx].customer = editedCustomer;
    setCompletedOrders(updatedOrders);
    localStorage.setItem("completedOrders", JSON.stringify(updatedOrders));
    setEditingIdx(null);
  };

  // Handle inline changes
  const handleChange = (key, value) => {
    setEditedCustomer({ ...editedCustomer, [key]: value });
  };

  // Mobile card component for better responsiveness
  const OrderCard = ({ order, idx, type }) => (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 sm:p-6 mb-4 hover:shadow-lg transition-all duration-300 max-[400px]:p-1">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Customer Info */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                  style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
                <FaUser className="text-white text-sm" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide max-[400px]:text-[10px]">Mijoz</label>
              {editingIdx === idx ? (
                <input
                  type="text"
                  value={editedCustomer.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="block w-full mt-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:border-transparent max-[400px]:text-[10px] max-[400px]:p-1"
                  style={{ focusRingColor: '#4B0A7A' }}
                />
              ) : (
                <p className="text-sm font-medium text-gray-900 truncate max-[400px]:text-[10px]">{order.customer.name}</p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                  style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
                <FaPhone className="text-white text-sm" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Telefon</label>
              {editingIdx === idx ? (
                <input
                  type="text"
                  value={editedCustomer.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="block w-full mt-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:border-transparent"
                  style={{ focusRingColor: '#4B0A7A' }}
                />
              ) : (
                <p className="text-sm font-medium text-gray-900">{order.customer.phone}</p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                  style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
                <FaMapMarkerAlt className="text-white text-sm" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Manzil</label>
              {editingIdx === idx ? (
                <input
                  type="text"
                  value={editedCustomer.address || ""}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="block w-full mt-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:border-transparent"
                  style={{ focusRingColor: '#4B0A7A' }}
                />
              ) : (
                <p className="text-sm font-medium text-gray-900 truncate">{order.customer.address || "-"}</p>
              )}
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                  style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
                <FaShoppingCart className="text-white text-sm" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Buyurtmalar</label>
              <div className="mt-1 space-y-1">
                {order.orders.map((book, bookIdx) => (
                  <div key={bookIdx} className="bg-gray-50 rounded-lg px-3 py-2">
                    <p className="text-sm font-medium text-gray-900">{book.type}</p>
                    <p className="text-xs text-gray-600">{book.count} dona</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Price and Date */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                  style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
                <FaMoneyBillWave className="text-white text-sm" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Umumiy narx</label>
              <p className="text-lg font-bold text-green-600 mt-1 max-[400px]:text-[1px]">
                {order.orders.reduce((sum, book) => sum + Number(book.price ?? 0), 0).toLocaleString()} so'm
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                  style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
                <FaCalendar className="text-white text-sm" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Sana</label>
              <p className="text-sm font-medium text-gray-900 mt-1">{order.customer.date}</p>
            </div>
          </div>

          {/* Actions */}
          {type === "completed" && (
            <div className="flex items-center space-x-2 pt-2 max-[400px]:flex-col max-[400px]:items-end max-[400px]:gap-1">
              {editingIdx === idx ? (
                <button
                  onClick={saveEdit}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-md max-[400px]:w-[100%]"
                >
                  <FaCheck className="text-sm" />
                  <span className="text-sm font-medium">Saqlash</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleEdit(idx)}
                    className="flex-1 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-md  max-[400px]:w-[100%]"
                    style={{ backgroundColor: '#4B0A7A' }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#5B1A8A'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#4B0A7A'}
                  >
                    <FaEdit className="text-sm" />
                    <span className="text-sm font-medium">Tahrirlash</span>
                  </button>
                  <button
                    onClick={() => handleDelete(idx)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-md  max-[400px]:w-[100%]"
                  >
                    <FaTrash className="text-sm" />
                    <span className="text-sm font-medium">O'chirish</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Desktop table component
  const renderTable = (orders, type) => {
    if (orders.length === 0) {
      return (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaShoppingCart className="text-gray-400 text-2xl" />
          </div>
          <p className="text-gray-500 text-lg font-medium">Buyurtma yo'q</p>
        </div>
      );
    }

    return (
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Mijoz</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Telefon</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Manzil</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Buyurtmalar</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Umumiy narx</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Sana</th>
              {type === "completed" && <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">Actions</th>}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order, idx) => (
              <tr key={idx} className="hover:bg-purple-50 transition-colors duration-200" 
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(75, 10, 122, 0.05)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingIdx === idx ? (
                    <input
                      type="text"
                      value={editedCustomer.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:border-transparent"
                      style={{ focusRingColor: '#4B0A7A' }}
                    />
                  ) : (
                    <div className="text-sm font-medium text-gray-900">{order.customer.name}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingIdx === idx ? (
                    <input
                      type="text"
                      value={editedCustomer.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:border-transparent"
                      style={{ focusRingColor: '#4B0A7A' }}
                    />
                  ) : (
                    <div className="text-sm text-gray-900">{order.customer.phone}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingIdx === idx ? (
                    <input
                      type="text"
                      value={editedCustomer.address || ""}
                      onChange={(e) => handleChange("address", e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:border-transparent"
                      style={{ focusRingColor: '#4B0A7A' }}
                    />
                  ) : (
                    <div className="text-sm text-gray-900">{order.customer.address || "-"}</div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {order.orders.map((book, bookIdx) => (
                      <div key={bookIdx} className="mb-1">
                        {book.type} ({book.count} dona)
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-green-600">
                    {order.orders.reduce((sum, book) => sum + Number(book.price ?? 0), 0).toLocaleString()} so'm
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{order.customer.date}</div>
                </td>
                {type === "completed" && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      {editingIdx === idx ? (
                        <button
                          onClick={saveEdit}
                          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors duration-200 shadow-md"
                        >
                          <FaCheck />
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEdit(idx)}
                            className="text-white p-2 rounded-lg transition-colors duration-200 shadow-md"
                            style={{ backgroundColor: '#4B0A7A' }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#5B1A8A'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#4B0A7A'}
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(idx)}
                            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors duration-200"
                          >
                            <FaTrash />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // Mobile cards component
  const renderMobileCards = (orders, type) => {
    if (orders.length === 0) {
      return (
        <div className="lg:hidden text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaShoppingCart className="text-gray-400 text-2xl" />
          </div>
          <p className="text-gray-500 text-lg font-medium">Buyurtma yo'q</p>
        </div>
      );
    }

    return (
      <div className="lg:hidden space-y-4 ">
        {orders.map((order, idx) => (
          <OrderCard key={idx} order={order} idx={idx} type={type} />
        ))}
      </div>
    );
  };

  const getCurrentOrders = () => {
    switch (currentSlide) {
      case 0: return washerOrders;
      case 1: return packerOrders;
      case 2: return completedOrders;
      default: return [];
    }
  };

  const getCurrentType = () => {
    switch (currentSlide) {
      case 0: return "washer";
      case 1: return "packer";
      case 2: return "completed";
      default: return "washer";
    }
  };

  return (
    <Container>
      <Information />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 max-[400px]:text-[15px]">
            Buyurtmalar Boshqaruvi
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto max-[400px]:text-[10px]">
            Barcha buyurtmalarni kuzatib boring va boshqaring
          </p>
        </div>

        {/* Slide Navigation Tabs */}
        <div className="flex flex-col sm:flex-row justify-center mb-8 space-y-2 sm:space-y-0 sm:space-x-4">
          {slides.map((slide) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(slide.id)}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                currentSlide === slide.id
                  ? 'bg-gradient-to-r from-purple-800 to-purple-900 text-white shadow-lg transform scale-105'
                  : 'bg-white text-purple-800 border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-300 max-[400px]:text-[10px]'
              }`}
              style={currentSlide === slide.id ? { backgroundColor: '#4B0A7A' } : {}}
            >
              {slide.title}
            </button>
          ))}
        </div>

        {/* Content Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Header with gradient */}
          <div className="px-6 py-4" style={{ background: 'linear-gradient(135deg, #4B0A7A 0%, #6B1A9A 100%)' }}>
            <h3 className="text-xl font-bold text-white text-center max-[400px]:text-[15px]">
              {slides[currentSlide].title}
            </h3>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6">
            {renderTable(getCurrentOrders(), getCurrentType())}
            {renderMobileCards(getCurrentOrders(), getCurrentType())}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center space-x-4 mt-8">
          <button
            onClick={prevSlide}
            className="text-white p-3 sm:p-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-110 touch-manipulation "
            style={{ 
              backgroundColor: '#4B0A7A',
              boxShadow: '0 4px 15px rgba(75, 10, 122, 0.3)'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#5B1A8A'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#4B0A7A'}
          >
            <FaChevronLeft className="text-lg" />
          </button>

          {/* Dots indicator */}
          <div className="flex space-x-2">
            {slides.map((slide) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(slide.id)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === slide.id
                    ? 'transform scale-125'
                    : 'bg-gray-300 hover:bg-purple-300'
                }`}
                style={currentSlide === slide.id ? { backgroundColor: '#4B0A7A' } : {}}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="text-white p-3 sm:p-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-110 touch-manipulation"
            style={{ 
              backgroundColor: '#4B0A7A',
              boxShadow: '0 4px 15px rgba(75, 10, 122, 0.3)'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#5B1A8A'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#4B0A7A'}
          >
            <FaChevronRight className="text-lg" />
          </button>
        </div>
      </div>
    </Container>
  );
}

export default Info;