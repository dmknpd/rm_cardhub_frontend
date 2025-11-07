import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "./components/templates/Layout";
import RouteGuard from "./components/organisms/RouteGuard";
import { UserPage } from "./components/pages/user/UserPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Guest only --- */}
        <Route element={<RouteGuard type="guest" />}>
          {/* <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> */}
        </Route>

        {/* --- Auth only --- */}
        <Route element={<RouteGuard type="protected" />}>
          <Route path="/profile" element={<UserPage />} />
          <Route path="/users/:id" element={<UserPage />} />
        </Route>

        <Route path="/" element={<Layout>Home</Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
