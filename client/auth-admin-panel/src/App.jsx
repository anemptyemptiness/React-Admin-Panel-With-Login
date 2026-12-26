import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { Toaster } from "sonner";
import { MainHeader } from "./components/Main/Header";
import { AdminPanel } from "./components/AdminPanel/AdminPanel";
import { Registration } from "./components/Registration/Registration";
import { LoginPage } from "./components/Login/Login";
import { ForgotPassword } from "./components/Password/ForgotPassword";
import { ChangePassword } from "./components/Password/ChangePassword";
import { Approve } from "./components/Approve/Approve";
import { AuthProvider } from "./context/AuthProvider";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";

export default function App() {
  return (
    <>
      <Toaster />
      <AuthProvider>
        <div className="flex flex-col min-h-dvh w-full">
          <MainHeader />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LoginPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="admin-panel" element={<AdminPanel />} />
              </Route>

              <Route path="registration" element={<Registration />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              <Route
                path="change-password/:token"
                element={<ChangePassword />}
              />
              <Route path="approve/:email" element={<Approve />} />
            </Routes>
          </BrowserRouter>
        </div>
      </AuthProvider>
    </>
  );
}
