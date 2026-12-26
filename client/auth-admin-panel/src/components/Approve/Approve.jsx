import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { usersAPI } from "../../api/users";
import { toast } from "sonner";

export function Approve() {
  const { email } = useParams();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const requestedEmail = useRef(null);
  const errorToast = toast.error;
  const successToast = toast.success; 

  useEffect(() => {
    if (requestedEmail.current === email) return;
    requestedEmail.current = email;

    const approve = async () => {
      try {
        const resp = await usersAPI.approve(email);

        if (!resp.ok) {
          const data = await resp.json();
          errorToast("Что-то пошло не так...");
          throw new Error(data.error);
        }

        successToast("Верификация прошла успешно! Ваша учётная запись создана")
        navigate("/", { replace: true });
      } catch (error) {
        errorToast("Что-то пошло не так...");
        setErrorMessage(error.message);
      }
    };

    approve();
  }, [email, navigate, successToast, errorToast]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-6 text-center">
      {errorMessage ? (
        <>
          <span className="text-red-600 text-sm">{errorMessage}</span>

          <button
            className="text-[#6254BE] hover:underline cursor-pointer"
            onClick={() => navigate("/", { replace: true })}
          >
            Вернуться на страницу входа
          </button>
        </>
      ) : (
        <span className="text-[#716A85]">Подтверждаем ваш Email...</span>
      )}
    </div>
  );
}
