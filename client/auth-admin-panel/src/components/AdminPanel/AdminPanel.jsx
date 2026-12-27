import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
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
  const [lastLoginAtFilter, setLastLoginAtFilter] = useState("1");
  const [reloadVersion, setReloadVersion] = useState(0);
  const [isBlocking, setIsBlocking] = useState(false);
  const [isUnblocking, setIsUnblocking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeletingUnverified, setIsDeletingUnverified] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const errorToast = toast.error;
  const successToast = toast.success;

  useEffect(() => {
    const getUsers = async () => {
      try {
        const resp = await usersAPI.getUsersByFilter({
          email: emailFilter,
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
  }, [
    emailFilter,
    lastLoginAtFilter, 
    reloadVersion,
    navigate]);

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
  const isAllChecked =
    items.length > 0 && items.every((item) => checkedIds.includes(item.id));

  const selectedEmails = items
    .filter((item) => checkedIds.includes(item.id))
    .map((item) => item.email);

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

  const handleBlock = async () => {
    if (!selectedEmails.length || isBlocking) return;

    setIsBlocking(true);
    setErrorMessage("");

    try {
      const resp = await usersAPI.block(selectedEmails);

      if (resp.status === 401 || resp.status === 403) {
        navigate("/", { replace: true });
        return;
      }

      if (!resp.ok) {
        const data = await resp.json();
        errorToast("Что-то пошло не так...");
        throw new Error(data.error);
      }

      setCheckedIds([]);
      setReloadVersion((prev) => prev + 1);
      successToast("Пользователи успешно заблокированы");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
    } finally {
      setIsBlocking(false);
    }
  };

  const handleUnblock = async () => {
    if (!selectedEmails.length || isUnblocking) return;

    setIsUnblocking(true);
    setErrorMessage("");

    try {
      const resp = await usersAPI.unblock(selectedEmails);

      if (resp.status === 401 || resp.status === 403) {
        navigate("/", { replace: true });
        return;
      }

      if (!resp.ok) {
        const data = await resp.json();
        errorToast("Что-то пошло не так...");
        throw new Error(data.error);
      }

      setCheckedIds([]);
      setReloadVersion((prev) => prev + 1);
      successToast("Пользователи успешно разблокированы");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
    } finally {
      setIsUnblocking(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedEmails.length || isDeleting) return;

    setIsDeleting(true);
    setErrorMessage("");

    try {
      const resp = await usersAPI.delete(selectedEmails);

      if (resp.status === 401 || resp.status === 403) {
        navigate("/", { replace: true });
        return;
      }

      if (!resp.ok) {
        const data = await resp.json();
        errorToast("Что-то пошло не так...");
        throw new Error(data.error);
      }

      setCheckedIds([]);
      setReloadVersion((prev) => prev + 1);
      successToast("Пользователи успешно удалены");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteUnverified = async () => {
    if (isDeletingUnverified) return;

    setIsDeletingUnverified(true);
    setErrorMessage("");

    try {
      const resp = await usersAPI.deleteUnverified();

      if (resp.status === 401 || resp.status === 403) {
        navigate("/", { replace: true });
        return;
      }

      if (!resp.ok) {
        const data = await resp.json();
        errorToast("Что-то пошло не так...");
        throw new Error(data.error);
      }

      setCheckedIds([]);
      setReloadVersion((prev) => prev + 1);
      successToast("Неверифицированные пользователи успешно удалены");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
    } finally {
      setIsDeletingUnverified(false);
    }
  };

  return (
    <>
      <div className="flex flex-col w-full min-w-0 max-w-7xl mx-auto overflow-auto px-4 py-6">
        <div className="flex flex-wrap w-full justify-between mb-3 gap-2">
          <div className="flex flex-wrap gap-2">
            <BlockButton
              blockUsers={handleBlock}
              disabled={!selectedEmails.length || isBlocking}
            />
            <UnblockButton
              unblockUsers={handleUnblock}
              disabled={!selectedEmails.length || isUnblocking}
            />
            <DeleteButton
              deleteUsers={handleDelete}
              disabled={!selectedEmails.length || isDeleting}
            />
            <DeleteUnverifiedButton
              deleteUnverifiedUsers={handleDeleteUnverified}
              disabled={isDeletingUnverified}
            />
            <SearchInput setEmailFilter={setEmailFilter} />
          </div>
          <div className="flex">
            <LogoutButton setErrorMessage={setErrorMessage} />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D8D2E8] bg-white">
          {errorMessage && (
            <p className="text-sm text-red-700">{errorMessage}</p>
          )}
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
                      className="cursor-pointer"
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
