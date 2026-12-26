import errorIcon from "../../assets/error-icon.png";
import eyeClosed from "../../assets/eye-closed.png";
import eyeOpened from "../../assets/eye-opened.png";
import { useState } from "react";
import { usersAPI } from "../../api/users";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import { toast } from "sonner";

export function ChangePassword() {
  const [passwordIcon, setPasswordIcon] = useState(eyeClosed);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [isSent, setIsSent] = useState(false);
  const { token } = useParams();
  const navigate = useNavigate();
  const errorToast = toast.error;
  const successToast = toast.success;

  const cpElementStyles =
    "flex items-center justify-between border border-[#D8D2E8] rounded-lg bg-[#FFFFFF] text-[14px]";
  const errorStyles =
    "border border-[#e63f3f] rounded-lg focus:outline-none focus:border-[#e63f3f]";
  const isPasswordMatch =
    password === confirmedPassword && password.length != 0;
  const isError = !isPasswordMatch || errorMessage;

  const showPassword = () => {
    setPasswordIcon(eyeOpened);
    setIsPasswordHidden(false);
  };

  const hidePassword = () => {
    setPasswordIcon(eyeClosed);
    setIsPasswordHidden(true);
  };

  const handleChangePassword = async () => {
    try {
      const resp = await usersAPI.changePassword({
        email: email,
        password: password,
      });

      if (!resp.ok) {
        const respData = await resp.json();
        setErrorMessage(respData.error);
        errorToast("Что-то пошло не так...");
        return;
      }

      setIsSent(true);
      successToast("Пароль успешно изменён!");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
      return;
    }
  };

  useEffect(() => {
    const getUserByCryptToken = async (token) => {
      try {
        const resp = await usersAPI.getUserByCryptToken(token);
        const respData = await resp.json();

        if (!resp.ok) {
          setErrorMessage(respData.error);
          return;
        }

        setEmail(respData.email);
      } catch (error) {
        setErrorMessage(error);
        return;
      }
    };

    getUserByCryptToken(token);
  }, [token]);

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center px-4 py-6">
        <div className="w-full max-w-sm text-[#716A85] gap-8">
          <div className="flex flex-col items-center text-center justify-center">
            <span className="text-2xl font-bold text-black">
              Установите новый пароль
            </span>
            <span>Введите новый пароль и подтвердите его</span>
          </div>

          <div className="flex flex-col gap-4 w-full mt-4">
            <div className={cpElementStyles}>
              <div className="flex flex-col p-1 ml-1 w-full">
                <span>Пароль</span>
                <input
                  type={isPasswordHidden ? "password" : "text"}
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="qwerty123456"
                  className={`w-full min-w-0 ${isPasswordMatch ? "" : errorStyles}`}
                />
              </div>
              <button
                type="button"
                className="p-1 mr-1 active:scale-95 cursor-pointer"
                onPointerCancel={hidePassword}
                onPointerDown={showPassword}
                onPointerUp={hidePassword}
                onPointerLeave={hidePassword}
              >
                <img
                  className="w-4 h-4 shrink-0"
                  src={passwordIcon}
                  alt="password_eye_icon"
                />
              </button>
            </div>

            <div className={cpElementStyles}>
              <div className="flex flex-col p-1 ml-1 w-full">
                <span>Подтвердите пароль</span>
                <input
                  type={isPasswordHidden ? "password" : "text"}
                  name="password"
                  onChange={(e) => setConfirmedPassword(e.target.value)}
                  placeholder="qwerty123456"
                  className={`w-full min-w-0 ${isPasswordMatch ? "" : errorStyles}`}
                />
              </div>
              <button
                type="button"
                className="p-1 mr-1 active:scale-95 cursor-pointer"
                onPointerCancel={hidePassword}
                onPointerDown={showPassword}
                onPointerUp={hidePassword}
                onPointerLeave={hidePassword}
              >
                <img
                  className="w-4 h-4 shrink-0"
                  src={passwordIcon}
                  alt="password_eye_icon"
                />
              </button>
            </div>

            {isError && (
              <>
                <div className="flex items-center gap-2 text-[#DC2626] border border-[#FECACA] rounded-xl p-1 bg-[#FEE2E2]">
                  <img src={errorIcon} alt="error_icon" className="w-5 h-5" />
                  <span>
                    {errorMessage.length === 0
                      ? "Заполните все поля"
                      : errorMessage}
                  </span>
                </div>
              </>
            )}
            <div className="flex flex-col w-full">
              {!isSent && (
                <>
                  <button
                    className={`h-8 rounded-lg text-[#FFFFFF] font-medium bg-[#6355C7] hover:bg-[#5042AE] hover:text-[#FFFAFA] active:scale-95 ${isError ? "cursor-not-allowed" : "cursor-pointer"}`}
                    onClick={handleChangePassword}
                    disabled={isError}
                  >
                    Сохранить пароль
                  </button>
                </>
              )}
              {isSent && (
                <>
                  <span className="text-center text-green-600">
                    Пароль успешно изменён!
                  </span>
                </>
              )}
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
        </div>
      </div>
    </>
  );
}
