import mailIcon from "../../assets/mail-icon.png";
import eyeClosed from "../../assets/eye-closed.png";
import eyeOpened from "../../assets/eye-opened.png";
import { usersAPI } from "../../api/users";
import { useCallback, useState } from "react";

export function LoginPage() {
  const [passwordIcon, setPasswordIcon] = useState(eyeClosed);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const showPassword = () => {
    setPasswordIcon(eyeOpened);
    setIsPasswordHidden(false);
  };

  const hidePassword = () => {
    setPasswordIcon(eyeClosed);
    setIsPasswordHidden(true);
  };

  const handleSubmit = () {

  };

  return (
    <>
      <div className="flex flex-col justify-center items-center text-[#716A85] w-3/5">
        <form
          action="/login"
          method="post"
          className="flex flex-col gap-4 w-1/3"
        >
          <div className="flex flex-col gap-px">
            <span className="text-gray-400 text-xm -mb-1">
              Добро пожаловать
            </span>
            <span className="font-bold text-xl text-[#29243E]">
              Войдите в админ панель
            </span>
          </div>

          <div className="flex items-center justify-between border border-[#D8D2E8] rounded-lg bg-[#FFFFFF] text-[14px]">
            <div className="flex flex-col p-1 ml-1 gap-1 w-full">
              <span>E-mail</span>
              <input
                type="text"
                name="email"
                onChange={(e) => setEmail(e.target.trim())}
                placeholder="example@gmail.com"
              />
            </div>
            <div className="p-1 mr-1">
              <img className="w-4 h-4" src={mailIcon} alt="mail_icon" />
            </div>
          </div>

          <div className="flex items-center justify-between border border-[#D8D2E8] rounded-lg bg-[#FFFFFF] text-[14px]">
            <div className="flex flex-col p-1 ml-1 w-full">
              <span>Пароль</span>
              <input
                type={isPasswordHidden ? "password" : "text"}
                name="password"
                onChange={(e) => setPassword(e.target)}
                placeholder="qwerty123456"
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
                className="w-4 h-4"
                src={passwordIcon}
                alt="password_eye_icon"
              />
            </button>
          </div>

          <div className="flex items-center justify-between text-[14px] -mt-3">
            <label className="flex gap-2">
              <input type="checkbox" value="" />
              Запомнить меня
            </label>
            <button
              type="button"
              className="hover:text-[#4a4092] hover:underline active:scale-95 cursor-pointer text-[#6355C7]"
            >
              Забыли пароль?
            </button>
          </div>

          <button
            type="submit"
            className="mt-4 h-10 rounded-lg text-[#FFFFFF] bg-[#6355C7] hover:bg-[#5042AE] hover:text-[#FFFAFA] active:scale-95"
          >
            Войти
          </button>
        </form>

        <div className="flex gap-1">
          <span>Нет аккаунта?</span>
          <button
            type="button"
            className="text-[#6355C7] hover:text-[#4a4092] active:scale-95 cursor-pointer hover:underline"
          >
            Зарегистрироваться
          </button>
        </div>
      </div>
    </>
  );
}
