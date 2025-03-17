import { FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router";
import { useCookies } from "react-cookie";

export default function LogoutButton() {
  const navigate = useNavigate();
  const [, , removeCookie] = useCookies(["loginCookie"]);

  const handleLogout = () => {
    removeCookie("loginCookie");
    navigate("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md focus:outline-none cursor-pointer mx-2"
    >
      <FiLogOut className="text-xl" />
      <span>Logout</span>
    </button>
  );
}
