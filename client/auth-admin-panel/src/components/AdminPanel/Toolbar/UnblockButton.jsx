import unblockIcon from "../../../assets/unblock-icon.png"

export function UnblockButton({ unblockUsers, disabled }) {
  return (
    <button
      type="button"
      title="Разблокировка всех выбранных пользователей по их email"
      disabled={disabled}
      onClick={unblockUsers}
      className="inline-flex rounded-xl p-2 items-center transition-all duration-150 ease-out cursor-pointer active:scale-95 bg-green-100 hover:bg-green-200 active:bg-green-300 border border-green- hover:border-green-300 active:border-green-400 text-green-800 disabled:bg-gray- disabled:border-gray-300 disabled:cursor-not-allowed disabled:active:scale-100"
    >
      <img className="h-5 w-5" src={unblockIcon} alt="unblock_icon" />
    </button>
  );
}
