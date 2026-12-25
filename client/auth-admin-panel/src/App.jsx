import "./App.css";
import { MainHeader } from "./components/main/Header";
import { AdminPanel } from "./components/admin_panel/AdminPanel";
import { BrowserRouter, Routes, Route } from "react-router";
import { Registration } from "./components/registration/Registration";
import { LoginPage } from "./components/login/Login";
import { ForgotPassword } from "./components/password/ForgotPassword";
import { ChangePassword } from "./components/password/ChangePassword";

export default function App() {
  return (
    <>
      <div className="flex flex-col min-h-dvh w-full">
        <MainHeader />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="admin-panel" element={<AdminPanel />} />
            <Route path="registration" element={<Registration />} />
            <Route path="forgot-password" element={<ForgotPassword />}/>
            <Route path="change-password/:token" element={<ChangePassword />}/>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}
