import logoutIcon from "../../../assets/logout-icon.png";

export function LogoutButton() {
  return (
    <>
      <div className="inline-flex gap-1 rounded-xl p-2 items-center transition-all duration-150 ease-out active:scale-95 cursor-pointer bg-white hover:bg-violet-100 active:bg-violet-200 border border-violet-200 hover:border-violet-300 active:border-violet-400 text-[#6254BE]">
        <img className="w-5 h-5" src={logoutIcon} alt="logout_icon" />
        <button>Выйти</button>
      </div>
    </>
  );
}
