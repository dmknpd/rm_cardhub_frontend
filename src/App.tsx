import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LoginPage } from "./components/pages/auth/LoginPage";
import { RegisterPage } from "./components/pages/auth/RegisterPage";
import { Layout } from "./components/templates/Layout";
import RouteGuard from "./components/organisms/RouteGuard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Guest only --- */}
        <Route element={<RouteGuard type="guest" />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* --- Auth only --- */}
        <Route element={<RouteGuard type="protected" />}>
          <Route path="/profile" element={<Layout>Profile</Layout>} />
        </Route>

        <Route path="/" element={<Layout>Home</Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
