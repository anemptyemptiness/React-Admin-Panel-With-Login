import trashboxIcon from "../../../assets/trashbox-icon.png";

export function DeleteButton({ items, selectedItemId }) {
  return (
    <>
      <div className="inline-flex gap-1 rounded-xl p-2 items-center transition-all duration-150 ease-out active:scale-95 cursor-pointer bg-red-100 hover:bg-red-200 active:bg-red-300 border border-red-200 hover:border-red-300 active:border-red-400 text-red-700">
        <button
          onClick={() => items.filter((item) => item.id !== selectedItemId)}
        >
          <img className="h-5 w-5" src={trashboxIcon} alt="trashbox_icon" />
        </button>
      </div>
    </>
  );
}
