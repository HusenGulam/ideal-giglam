import { FaSignOutAlt } from "react-icons/fa";

function Information() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user"); // user ni o'chirish
    window.location.href = "/";  // login sahifasiga yo'naltirish
  };

  return (
    <section>
      <div className="information flex justify-between items-center pt-10">
        <h1 className="title text-[#4B0A7A] font-[700] text-[30px] max-[400px]:text-[15px]">
          {user?.role}
        </h1>

        <h1 className="user_name text-[#4B0A7A] font-[700] text-[30px] max-[400px]:text-[15px]">
          {user?.name}
        </h1>

        <button onClick={handleLogout}>
          <FaSignOutAlt className="user_icon text-[#4B0A7A] text-[30px] cursor-pointer hover:text-purple-700 transition-colors max-[400px]:text-[15px]" />
        </button>
      </div>
    </section>
  );
}

export default Information;
