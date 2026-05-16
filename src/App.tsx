import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import CustomerPage from "./pages/CustomerPage";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <BrowserRouter>
      <div className="bg-gray-100 h-screen select-none">
        <Header
          title="俺のポートフォリオ"
          onMenuClick={() =>
            setIsSidebarOpen(!isSidebarOpen)
          }
        />

        <div className="flex select-none">
          <Sidebar isOpen={isSidebarOpen} />

          <main className="flex-1 p-6">
            <Routes>
              <Route
                path="/"
                element={<div>ホーム</div>}
              />
              <Route
                path="/customers"
                element={<CustomerPage />}
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;