import { BrowserRouter, Route, Routes } from "react-router-dom";

import RouteGuard from "./components/organisms/RouteGuard";
import { UserPage } from "./components/pages/user/UserPage";
import { useInitAuth } from "./hooks/auth/useInitAuth";
import { CardListPage } from "./components/pages/CardListPage";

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

        <Route path="/" element={<CardListPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
