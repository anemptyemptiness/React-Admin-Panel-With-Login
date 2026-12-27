import trashboxIcon from "../../../assets/trashbox-icon.png";

export function DeleteButton({ deleteUsers, disabled }) {
  return (
    <button
      type="button"
      title="Удаление всех выбранных пользователей по их email"
      disabled={disabled}
      onClick={deleteUsers}
      className="inline-flex rounded-xl p-2 items-center  cursor-pointer bg-red-100 hover:bg-red-200 active:bg-red-300 border border-red-200 hover:border-red-300 active:border-red-400 text-red-700 disabled:bg-gray-200 disabled:border-gray-300 disabled:cursor-not-allowed"
    >
      <img className="h-5 w-5" src={trashboxIcon} alt="delete_icon" />
    </button>
  );
}
