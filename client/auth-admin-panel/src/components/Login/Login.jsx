import mailIcon from "../../assets/mail-icon.png";
import eyeClosed from "../../assets/eye-closed.png";
import eyeOpened from "../../assets/eye-opened.png";
import errorIcon from "../../assets/error-icon.png";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";

export function LoginPage() {
  const [passwordIcon, setPasswordIcon] = useState(eyeClosed);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const isError = errorMessage.length > 0;

  const showPassword = () => {
    setPasswordIcon(eyeOpened);
    setIsPasswordHidden(false);
  };

  const hidePassword = () => {
    setPasswordIcon(eyeClosed);
    setIsPasswordHidden(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login({
        email: email,
        password: password,
        rememberMe: rememberMe,
      });

      setErrorMessage("");

      navigate("/admin-panel", {
        replace: true,
      });
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const loginElementStyles =
    "flex items-center justify-between border border-[#D8D2E8] rounded-lg bg-[#FFFFFF] text-[14px]";

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center px-4 py-6">
        <div className="w-full max-w-sm text-[#716A85]">
          <form method="post" className="flex flex-col gap-4 w-full">
            <div className="flex flex-col gap-px">
              <span className="text-gray-400 text-xm -mb-1">
                С возвращением!
              </span>
              <span className="font-bold text-xl text-[#29243E]">
                Войдите в админ панель
              </span>
            </div>

            <div className={loginElementStyles}>
              <div className="flex flex-col p-1 ml-1 gap-1 w-full">
                <span>E-mail</span>
                <input
                  type="text"
                  name="email"
                  onChange={(e) => setEmail(e.target.value.trim())}
                  placeholder="example@gmail.com"
                  className={`w-full min-w-0 ${
                    isError ? "border border-[#e63f3f] rounded-lg p-1" : ""
                  }`}
                />
              </div>
              <div className="p-1 mr-1 shrink-0">
                <img className="w-4 h-4" src={mailIcon} alt="mail_icon" />
              </div>
            </div>

            <div className={loginElementStyles}>
              <div className="flex flex-col p-1 ml-1 w-full">
                <span>Пароль</span>
                <input
                  type={isPasswordHidden ? "password" : "text"}
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="qwerty123456"
                  className={`w-full min-w-0 ${
                    isError ? "border border-[#e63f3f] rounded-lg p-1" : ""
                  }`}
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

            <div className="flex flex-wrap items-center justify-between text-[14px] -mt-3">
              <label className="flex gap-2">
                <input
                  type="checkbox"
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Запомнить меня
              </label>
              <button
                type="button"
                className="flex hover:text-[#4a4092] hover:underline active:scale-95 cursor-pointer text-[#6355C7]"
                onClick={() => {
                  navigate("/forgot-password", { replace: true });
                }}
              >
                Забыли пароль?
              </button>
            </div>

            <div className="flex flex-col w-full">
              {isError && (
                <div className="flex items-center gap-2 text-[#DC2626] border border-[#FECACA] rounded-xl p-1 bg-[#FEE2E2]">
                  <img src={errorIcon} alt="error_icon" className="w-5 h-5" />
                  <span>Неверный email или пароль</span>
                </div>
              )}
              <button
                type="submit"
                className={`mt-4 h-10 rounded-lg text-[#FFFFFF] bg-[#6355C7] hover:bg-[#5042AE] hover:text-[#FFFAFA] active:scale-95 cursor-pointer`}
                onClick={handleSubmit}
              >
                Войти
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-1">
            <span>Нет аккаунта?</span>
            <button
              type="button"
              className="text-[#6355C7] hover:text-[#4a4092] active:scale-95 cursor-pointer hover:underline"
              onClick={() => navigate("registration")}
            >
              Зарегистрироваться
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
