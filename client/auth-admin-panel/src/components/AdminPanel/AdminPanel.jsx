import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { BlockButton } from "./Toolbar/BlockButton";
import { DeleteButton } from "./Toolbar/DeleteButton";
import { DeleteUnverifiedButton } from "./Toolbar/DeleteUnverifiedButton";
import { SearchInput } from "./Toolbar/SearchInput";
import { UnblockButton } from "./Toolbar/UnblockButton";
import { TableHeader } from "./UsersTable/TableHeader";
import { usersAPI } from "../../api/users";
import { prettifyLastLoginAt } from "../../utils/lastLoginAt";
import { LogoutButton } from "./Toolbar/LogoutButton";

export function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [emailFilter, setEmailFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [lastLoginAtFilter, setLastLoginAtFilter] = useState("1");
  const navigate = useNavigate();

  useEffect(() => {
    const getUsers = async () => {
      try {
        const resp = await usersAPI.getUsersByFilter({
          email: emailFilter,
          statusFilter: statusFilter,
          lastLoginAt: lastLoginAtFilter,
        });
        const respData = await resp.json();

        if (!resp.ok) {
          navigate("/", { replace: true });
          return;
        }

        setUsers(respData.users);
      } catch {
        navigate("/", { replace: true });
        return;
      }
    };

    getUsers();
  }, [emailFilter, statusFilter, lastLoginAtFilter, navigate]);

  let items = [];
  for (const user of users) {
    items.push({
      id: user.id,
      email: user.email,
      name: user.name,
      status: user.status,
      lastLoginAt: user.lastLoginAt,
      checked: false,
    });
  }

  const [checkedIds, setCheckedIds] = useState([]);
  const isAllChecked = items.length > 0 && checkedIds.length === items.length;

  const handleCheckAll = (event) => {
    if (event.target.checked) {
      setCheckedIds(items.map((item) => item.id));
    } else {
      setCheckedIds([]);
    }
  };

  const handleCheckOne = (id) => {
    setCheckedIds((prevChecked) =>
      prevChecked.includes(id)
        ? prevChecked.filter((itemId) => itemId !== id)
        : [...prevChecked, id],
    );
  };

  return (
    <>
      <div className="flex flex-1 flex-col w-full max-w-3/5 mx-auto overflow-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-2">
            <BlockButton />
            <UnblockButton />
            <DeleteButton />
            <DeleteUnverifiedButton />
            <SearchInput setEmailFilter={setEmailFilter} />
          </div>
          <div className="flex">
            <LogoutButton />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D8D2E8] bg-white">
          <table className="w-full min-w-180 border-collapse text-left text-sm">
            <TableHeader
              isAllChecked={isAllChecked}
              handleCheckAll={handleCheckAll}
              setLastLoginAtFilter={setLastLoginAtFilter}
            />

            <tbody className="text-[#29243E]">
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-[#E8E4F0] last:border-b-0 hover:bg-[#F5F3FF]"
                >
                  <td className="p-4">
                    <input
                      type="checkbox"
                      className="cursor-pointer active:scale-95"
                      checked={checkedIds.includes(item.id)}
                      onChange={() => {
                        handleCheckOne(item.id);
                      }}
                    />
                  </td>

                  <td className="p-4">{item.name}</td>

                  <td className="p-4">{item.email}</td>

                  <td className="p-4">{item.status}</td>

                  <td className="p-4">
                    {prettifyLastLoginAt(item.lastLoginAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
