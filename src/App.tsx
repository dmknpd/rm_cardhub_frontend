import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Header } from "./components/Layout/Header";
import { LoginForm } from "./features/auth/components/LoginForm";
import { RegisterForm } from "./features/auth/components/RegisterForm";
import { useInitAuth } from "./features/auth/hooks/useInitAuth";
import { useAuth } from "./features/auth/hooks/useAuth";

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
