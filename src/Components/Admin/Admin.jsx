import { useState } from "react";
import Container from "../Container/Container";
import Information from "../Information/Information";
import Addition from "./Addition";
import Allbook from "./Allbook";
import AddOrder from "./AddOrder";

function Admin() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orders, setOrders] = useState([]);

  return (
    <section>
      <Container>
        <Information />

        <Allbook orders={orders} />
        
        <Addition />

        <div className="WorkerPLus flex flex-col gap-5 justify-around mt-[10px] mb-[50px]">
          <button
            onClick={() => setIsModalOpen(true)}
            className="py-[20px] bg-[#4B0A7A] text-[#fff] rounded-[10px] text-[20px]"
          >
            Zakaz olish
          </button>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-[90%] max-w-[800px] relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 text-2xl font-bold text-gray-600 hover:text-black"
              >
                ×
              </button>

              <AddOrder setOrders={setOrders} onClose={() => setIsModalOpen(false)} />
            </div>
          </div>
        )}

      </Container>
    </section>
  );
}

export default Admin;
