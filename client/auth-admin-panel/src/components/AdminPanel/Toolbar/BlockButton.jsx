import blockIcon from "../../../assets/block-icon.png";

export function BlockButton({ blockUsers, disabled }) {
  return (
    <button
      type="button"
      title="Заблокировать пользователей"
      disabled={disabled}
      onClick={blockUsers}
      className="inline-flex rounded-xl p-2 items-center transition-all duration-150 ease-out cursor-pointer active:scale-95 bg-[#887bdf] hover:bg-[#594bb9] active:bg-[#4b3ca0] border border-[#6254BE]  hover:border-[#5143A9] active:border-[#44368F] text-white disabled:bg-gray-200 disabled:border-gray-300 disabled:cursor-not-allowed disabled:active:scale-100"
    >
      <img className="h-5 w-5" src={blockIcon} alt="block_icon" />
    </button>
  );
}
