import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { usersAPI } from "../../api/users";

export function Approve() {
  const { email } = useParams();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const requestedEmail = useRef(null);

  useEffect(() => {
    if (requestedEmail.current === email) return;
    requestedEmail.current = email;

    const approve = async () => {
      try {
        const resp = await usersAPI.approve(email);

        if (!resp.ok) {
          const data = await resp.json();
          throw new Error(data.error);
        }

        navigate("/admin-panel", { replace: true });
      } catch (error) {
        setErrorMessage(error.message);
      }
    };

    approve();
  }, [email, navigate]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3">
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
