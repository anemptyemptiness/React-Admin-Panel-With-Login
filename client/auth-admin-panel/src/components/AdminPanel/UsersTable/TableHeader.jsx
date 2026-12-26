import { useState } from "react";
import arrowUpIcon from "../../../assets/arrow-up-icon.png";
import arrowDownIcon from "../../../assets/arrow-down-icon.png";

export function TableHeader({
  isAllChecked,
  handleCheckAll,
  setLastLoginAtFilter,
}) {
  const [lastLoginAtArrowIcon, setLastLoginAtArrowIcon] = useState(arrowUpIcon);

  return (
    <>
      <thead className="bg-[#EDE9FE] text-[#716A85]">
        <tr>
          <th className="p-4 w-12">
            <input
              type="checkbox"
              className="cursor-pointer active:scale-95"
              checked={isAllChecked}
              onChange={handleCheckAll}
            />
          </th>
          <th className="p-4">
            <span>Имя</span>
          </th>
          <th className="p-4">
            <span>Email</span>
          </th>
          <th className="p-4">
            <span>Статус</span>
          </th>
          <th className="p-4">
            <div className="flex items-center gap-2">
              <img
                className="w-4 h-4"
                src={lastLoginAtArrowIcon}
                alt="arrow_up_down_icon"
              />
              <button
                className="cursor-pointer active:scale-90"
                onClick={() => {
                  setLastLoginAtArrowIcon((prevIcon) => {
                    return prevIcon === arrowUpIcon
                      ? arrowDownIcon
                      : arrowUpIcon;
                  });
                  setLastLoginAtFilter(
                    lastLoginAtArrowIcon === arrowUpIcon ? "0" : "1",
                  );
                }}
              >
                Последний вход
              </button>
            </div>
          </th>
        </tr>
      </thead>
    </>
  );
}
