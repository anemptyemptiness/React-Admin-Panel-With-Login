import blockIcon from "../../../assets/block-icon.png";

export function BlockButton({ blockUsers, disabled }) {
  return (
    <button
      type="button"
      title="Блокировка всех выбранных пользователей по их email"
      disabled={disabled}
      onClick={blockUsers}
      className="group inline-flex items-center justify-center gap-2 h-10 px-3 rounded-xl shrink-0 text-sm font-medium whitespace-nowrap bg-[#6254BE] text-white border border-[#6254BE] enabled:hover:bg-[#594bb9] enabled:active:bg-[#4b3ca0] cursor-pointer disabled:bg-gray-200 disabled:text-gray-500 disabled:border-gray-300 disabled:cursor-not-allowed"
    >
      <img
        className="h-5 w-5 shrink-0 brightness-0 invert group-disabled:invert-0 group-disabled:opacity-50"
        src={blockIcon}
        alt=""
      />
      <span>Блокировать</span>
    </button>
  );
}
