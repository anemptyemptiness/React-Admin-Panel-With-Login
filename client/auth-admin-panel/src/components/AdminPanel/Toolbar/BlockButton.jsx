import blockIcon from "../../../assets/block-icon.png";

export function BlockButton({ blockUsers, selectedItems }) {
  return (
    <>
      <div className="inline-flex rounded-xl p-2 items-center transition-all duration-150 ease-out active:scale-95 cursor-pointer bg-[#887bdf] hover:bg-[#594bb9] active:bg-[#4b3ca0] border border-[#6254BE] hover:border-[#5143A9] active:border-[#44368F] text-white">
        <img className="h-5 w-5" src={blockIcon} alt="block_icon" />
        <button
          className="cursor-pointer"
          onClick={() => {
            const fn = async () => {
              try {
                await blockUser();
              } catch {
                // пусто
              }
            }
          }}
        ></button>
      </div>
    </>
  );
}
