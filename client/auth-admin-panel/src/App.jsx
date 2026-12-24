import "./App.css";
import { MainBody } from "./components/main/Body";
import { MainHeader } from "./components/main/Header";
import { AdminPanel } from "./components/admin_panel/AdminPanel";
import { BrowserRouter, Routes, Route } from "react-router";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <div className="flex flex-col min-h-dvh w-full">
                <MainHeader />
                <MainBody />
              </div>
            }
          />
          <Route path="admin-panel" element={<AdminPanel />}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}
