import { useEffect, useState } from "react";
import { BlockButton } from "./Toolbar/BlockButton";
import { DeleteButton } from "./Toolbar/DeleteButton";
import { DeleteUnverifiedButton } from "./Toolbar/DeleteUnverifiedButton";
import { SearchInput } from "./Toolbar/SearchInput";
import { UnblockButton } from "./Toolbar/UnblockButton";
import { TableHeader } from "./UsersTable/TableHeader";
import { usersAPI } from "../../api/users";

export function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [emailFilter, setEmailFilter] = useState("");
  const [emailSortFilter, setEmailSortFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [lastLoginAtFilter, setLastLoginAtFilter] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        const resp = await usersAPI.getUsersByFilter({
          email: emailFilter,
          emailSort: emailSortFilter,
          statusFilter: statusFilter,
          lastLoginAt: lastLoginAtFilter,
        });
        const respData = await resp.json();

        if (!resp.ok) {
          setErrorMessage(respData.message);
          return;
        }

        setUsers(respData.users);
      } catch (error) {
        setErrorMessage(error);
        return;
      }
    };

    getUsers();
  });

  return (
    <>
      <div className="flex flex-1 flex-col items-center w-full max-w-3/5 bg-amber-200 mx-auto overflow-auto">
        <div className="flex items-center gap-2">
          <BlockButton />
          <UnblockButton />
          <DeleteButton />
          <DeleteUnverifiedButton />
          <SearchInput />
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D8D2E8] bg-white">
          <table className="w-full min-w-180 border-collapse text-left text-sm">
            <TableHeader />

            <tbody className="text-[#29243E]">
              {users.map(user => (
                <tr
                  key={user.id}
                  className="border-b border-[#E8E4F0] last:border-b-0 hover:bg-[#F5F3FF]"
                >
                  <td className="p-4">
                    <input type="checkbox" />
                  </td>
                  <td className="p-4">{user.name}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.status}</td>
                  <td className="p-4">{user.lastLoginAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
