import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Header } from "./components/organisms/Header";
import { LoginForm } from "./components/organisms/auth/LoginForm";
import { RegisterForm } from "./components/organisms/auth/RegisterForm";
import { useInitAuth } from "./hooks/auth/useInitAuth";
import { useAuth } from "./hooks/auth/useAuth";

function App() {
  const { isAuthLoading } = useAuth();
  useInitAuth();

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 w-full mx-auto container px-4 py-12 text-white flex flex-col">
          {isAuthLoading ? (
            <div className="flex flex-1 items-center justify-center">
              <div className="app_loader"></div>
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<div>Home</div>} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
            </Routes>
          )}
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
