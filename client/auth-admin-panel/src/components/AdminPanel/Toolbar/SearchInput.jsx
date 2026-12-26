import magnifierIcon from "../../../assets/magnifier-icon.png";

export function SearchInput({ setEmailFilter }) {
  return (
    <>
      <div className="flex h-10 w-56 px-3 rounded-lg text-sm bg-white text-[#29243E] placeholder:text-[#8C859E] border border-[#D8D2E8] hover:border-[#B5ACCF] focus:border-[#6254BE] focus:ring-2 focus:ring-[#6254BE]/20 outline-none transition-all duration-150">
        <div className="flex items-center justify-center gap-2">
          <img className="w-4 h-4" src={magnifierIcon} alt="magnifier_icon" />
          <input type="text" title="Поиск пользователей по email" placeholder="Поиск по Email..." onChange={(e) => {
            setEmailFilter(e.target.value.trim());
          }} />
        </div>
      </div>
    </>
  );
}
