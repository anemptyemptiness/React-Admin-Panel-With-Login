import mailIcon from "../../assets/mail-icon.png";
import errorIcon from "../../assets/error-icon.png";
import { useState } from "react";
import { usersAPI } from "../../api/users";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const canSend = email.length > 0;
  const isError = errorMessage.length > 0;
  const navigate = useNavigate();
  const errorToast = toast.error;
  const successToast = toast.success;

  const handleForgotPassword = async () => {
    try {
      const resp = await usersAPI.forgotPassword({
        email: email,
      });

      if (!resp.ok) {
        const respData = await resp.json();
        errorToast("Что-то пошло не так...");
        setErrorMessage(respData.error);
        return;
      }

      setIsSent(true);
      successToast("На ваш почтовый ящик было отправлено письмо с дальнейшими шагами");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
      return;
    }
  };

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center px-4 py-6">
        <div className="max-w-sm text-[#716A85] w-full gap-8">
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-black">
              Восстановление пароля
            </span>
            <span>Введите email, чтобы получить ссылку для сброса пароля</span>
          </div>

          {!isSent && (
            <>
              <div className="flex flex-col gap-4 w-full mt-4">
                <div className="flex items-center justify-between border border-[#D8D2E8] rounded-lg bg-[#FFFFFF] text-[14px]">
                  <div className="flex flex-col p-1 ml-1 w-full">
                    <span>E-mail</span>
                    <input
                      type="text"
                      name="email"
                      className={`w-full min-w-0 ${
                        !canSend
                          ? "border border-[#e63f3f] rounded-lg p-0.5 focus:outline-none focus:border-[#e63f3f]"
                          : "p-0.5"
                      }`}
                      onChange={(e) => setEmail(e.target.value.trim())}
                      placeholder="example@gmail.com"
                    />
                  </div>
                  <div className="p-1 mr-1 shrink-0">
                    <img className="w-4 h-4" src={mailIcon} alt="mail_icon" />
                  </div>
                </div>
                <div className="flex flex-col w-full">
                  {(!canSend || isError) && (
                    <>
                      <div className="flex items-center gap-2 text-[#DC2626] border border-[#FECACA] rounded-xl p-1 bg-[#FEE2E2]">
                        <img
                          src={errorIcon}
                          alt="error_icon"
                          className="w-5 h-5"
                        />
                        <span className="text-center text-red-600">
                          {" "}
                          {errorMessage.length === 0
                            ? "Заполните все поля"
                            : errorMessage}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <button
                    className={`h-8 rounded-lg text-[#FFFFFF] font-medium bg-[#6355C7] hover:bg-[#5042AE] hover:text-[#FFFAFA] active:scale-95 ${canSend ? "" : "cursor-not-allowed"}`}
                    onClick={handleForgotPassword}
                    disabled={!canSend}
                  >
                    Отправить ссылку
                  </button>
                  <button
                    className="h-8 text-[#6355C7] hover:text-[#5042AE] active:scale-95 underline cursor-pointer"
                    onClick={() => {
                      navigate("/", { replace: true });
                    }}
                  >
                    Вернуться ко входу
                  </button>
                </div>
              </div>
            </>
          )}
          {isSent && !isError && (
            <div className="text-center">
              <span className="text-green-600">
                Письмо успешно отправлено, проверьте ваш почтовый ящик!
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
