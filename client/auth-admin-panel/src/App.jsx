import "./App.css";
import { MainHeader } from "./components/main/Header";
import { AdminPanel } from "./components/admin_panel/AdminPanel";
import { BrowserRouter, Routes, Route } from "react-router";
import { Registration } from "./components/registration/Registration";
import { LoginPage } from "./components/login/Login";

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
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}
