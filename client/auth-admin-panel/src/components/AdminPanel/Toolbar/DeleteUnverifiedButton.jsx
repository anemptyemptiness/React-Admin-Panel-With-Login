import broomIcon from "../../../assets/broom-icon.png";

export function DeleteUnverifiedButton({ deleteUnverifiedUsers, disabled }) {
  return (
    <button
      type="button"
      title="Удаление всех неподтверждённых пользователей"
      disabled={disabled}
      onClick={deleteUnverifiedUsers}
      className="inline-flex rounded-xl p-2 items-center  cursor-pointer bg-amber-100 hover:bg-amber-200 active:bg-amber-300 border border-amber hover:border-amber-300 active:border-amber-400 text-amber-800 disabled:bg-gray disabled:border-gray-300 disabled:cursor-not-allowed"
    >
      <img className="h-5 w-5" src={broomIcon} alt="broom_icon" />
    </button>
  );
}
