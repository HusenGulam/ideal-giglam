import { FaUser } from "react-icons/fa";

function Information() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <section>
      <div className="information flex justify-between items-center pt-10">
        <h1 className="title text-[#4B0A7A] font-[700] text-[30px]">
          {user.role}
        </h1>
        {user ? (
          <h1 className="user_name text-[#4B0A7A] font-[700] text-[30px]">
            {user.name}
          </h1>
        ) : (
          <h1 className="user_name text-[#4B0A7A] font-[700] text-[30px]">
            Mehmon
          </h1>
        )}
        <FaUser className="user_icon text-[#4B0A7A] text-[30px]" />
      </div>
    </section>
  );
}

export default Information;
