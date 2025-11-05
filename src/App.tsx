import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Header } from "./components/Layout/Header";
import { LoginForm } from "./features/auth/components/LoginForm";
import { RegisterForm } from "./features/auth/components/RegisterForm";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 w-full mx-auto container px-4 py-12 text-white flex flex-col">
          <Routes>
            <Route path="/" element={<div>Home</div>} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
