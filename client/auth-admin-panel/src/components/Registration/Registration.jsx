import mailIcon from "../../assets/mail-icon.png";
import eyeClosed from "../../assets/eye-closed.png";
import eyeOpened from "../../assets/eye-opened.png";
import errorIcon from "../../assets/error-icon.png";
import nameIcon from "../../assets/name-icon.png";
import arrowLeft from "../../assets/arrow-left.png";
import { usersAPI } from "../../api/users";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export function Registration() {
  const [passwordIcon, setPasswordIcon] = useState(eyeClosed);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const errorToast = toast.error;
  const successToast = toast.success;

  const showPassword = () => {
    setPasswordIcon(eyeOpened);
    setIsPasswordHidden(false);
  };

  const hidePassword = () => {
    setPasswordIcon(eyeClosed);
    setIsPasswordHidden(true);
  };

  const registrationElementStyles =
    "flex items-center justify-between border border-[#D8D2E8] rounded-lg bg-[#FFFFFF] text-[14px]";
  const errorStyles =
    "border border-[#e63f3f] rounded-lg focus:outline-none focus:border-[#e63f3f]";
  const isPasswordMatch =
    password === confirmedPassword &&
    password.length != 0;
    const isFormInvalid = !name || !email || !isPasswordMatch;
    const isError = isFormInvalid || !!errorMessage;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const resp = await usersAPI.register({
        email: email,
        password: password,
        name: name,
      });
      
      if (!resp.ok) {
        const respData = await resp.json();
        errorToast("Что-то пошло не так...");
        setErrorMessage(respData.error);
        return;
      }
      
      navigate("/", { replace: true });
      successToast("Регистрация прошла успешно! Вам на почту отправлено письмо с дальнейшими шагами");
    } catch (error) {
      errorToast("Что-то пошло не так...");
      setErrorMessage(error.message);
      return;
    }
  };

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center px-4 py-6">
        <div className="w-full max-w-sm text-[#716A85]">
          <form method="post" className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-1 text-[12px]">
              <div>
                <img className="w-3 h-3" src={arrowLeft} alt="arrow_left_pic" />
              </div>
              <div>
                <button
                  type="button"
                  className="hover:underline cursor-pointer"
                  onClick={() => {
                    navigate("/", { replace: true });
                  }}
                >
                  Назад
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-px">
              <span className="text-gray-400 text-xm -mb-1">
                Добро пожаловать!
              </span>
              <span className="font-bold text-xl text-[#29243E]">
                Регистрация
              </span>
            </div>

            <div className={registrationElementStyles}>
              <div className="flex flex-col p-1 ml-1 gap-1 w-full">
                <span>Имя</span>
                <input
                  type="text"
                  name="name"
                  onChange={(e) => setName(e.target.value.trim())}
                  placeholder="Иванов Иван"
                  className={`w-full min-w-0 ${isError ? errorStyles : ""}`}
                />
              </div>
              <div className="p-1 mr-1 shrink-0">
                <img className="w-4 h-4" src={nameIcon} alt="mail_icon" />
              </div>
            </div>

            <div className={registrationElementStyles}>
              <div className="flex flex-col p-1 ml-1 gap-1 w-full">
                <span>E-mail</span>
                <input
                  type="text"
                  name="email"
                  onChange={(e) => setEmail(e.target.value.trim())}
                  placeholder="example@gmail.com"
                  className={`w-full min-w-0 ${isError ? errorStyles : ""}`}
                />
              </div>
              <div className="p-1 mr-1 shrink-0">
                <img className="w-4 h-4" src={mailIcon} alt="mail_icon" />
              </div>
            </div>

            <div className={registrationElementStyles}>
              <div className="flex flex-col p-1 ml-1 w-full">
                <span>Пароль</span>
                <input
                  type={isPasswordHidden ? "password" : "text"}
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="qwerty123456"
                  className={`w-full min-w-0  ${isPasswordMatch ? "" : errorStyles}`}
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

            <div className={registrationElementStyles}>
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

            <div className="flex flex-col w-full">
              {isError && (
                <div className="flex items-center gap-2 text-[#DC2626] border border-[#FECACA] rounded-xl p-1 bg-[#FEE2E2]">
                  <img src={errorIcon} alt="error_icon" className="w-5 h-5" />
                  <span>
                    {errorMessage.length === 0
                      ? "Заполните все поля"
                      : errorMessage}
                  </span>
                </div>
              )}
              <button
                type="submit"
                className={`mt-4 h-10 rounded-lg text-[#FFFFFF] bg-[#6355C7] hover:bg-[#5042AE] hover:text-[#FFFAFA] active:scale-95 ${isError ? "cursor-not-allowed" : ""}`}
                onClick={handleSubmit}
                disabled={isFormInvalid}
              >
                Зарегистрироваться
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
