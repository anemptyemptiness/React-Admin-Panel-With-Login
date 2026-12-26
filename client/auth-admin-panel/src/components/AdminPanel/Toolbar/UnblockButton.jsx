import unblockIcon from "../../../assets/unblock-icon.png"

export function UnblockButton() {
  return (
    <>
      <div
        className="inline-flex gap-1 rounded-xl p-2 items-center transition-all duration-150 ease-out active:scale-95 cursor-pointer bg-green-100 hover:bg-green-200 active:bg-green-300 border border-green-200 hover:border-green-300 active:border-green-400 text-green-800"
      >
        <button>
          <img className="h-5 w-5" src={unblockIcon} alt="unblock_icon" />
        </button>
      </div>
    </>
  );
}
