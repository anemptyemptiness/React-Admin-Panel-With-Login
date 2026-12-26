import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../../hooks/useAuth";
import logoutIcon from "../../../assets/logout-icon.png";

export function LogoutButton({ setErrorMessage }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setErrorMessage("");

    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      type="button"
      disabled={isLoggingOut}
      onClick={handleLogout}
      className="inline-flex gap-1 rounded-xl p-2 items-center transition-all duration-150 ease-out active:scale-95 cursor-pointer bg-white hover:bg-violet-100 active:bg-violet-200 border-violet hover:border-violet-300 active:border-violet-400 text-[#6254BE] disabled:bg-gray disabled:border-gray-300 disabled:cursor-not-allowed disabled:active:scale-100"
    >
      <img className="w-5 h-5" src={logoutIcon} alt="logout_icon" />
      Выйти
    </button>
  );
}
