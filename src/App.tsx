import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "./components/templates/Layout";
import RouteGuard from "./components/organisms/RouteGuard";
import { UserPage } from "./components/pages/user/UserPage";
import { useInitAuth } from "./hooks/auth/useInitAuth";

function App() {
  useInitAuth();

  return (
    <BrowserRouter>
      <Routes>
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
