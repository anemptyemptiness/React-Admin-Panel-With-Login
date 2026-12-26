import broomIcon from "../../../assets/broom-icon.png";

export function DeleteUnverifiedButton() {
  return (
    <>
      <div className="inline-flex gap-1 rounded-xl p-2 items-center transition-all duration-150 ease-out active:scale-95 cursor-pointer bg-amber-100 hover:bg-amber-200 active:bg-amber-300 border border-amber-200 hover:border-amber-300 active:border-amber-400 text-amber-800">
        <button>
          <img className="h-5 w-5" src={broomIcon} alt="trashbox_icon" />
        </button>
      </div>
    </>
  );
}
