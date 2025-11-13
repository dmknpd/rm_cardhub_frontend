import { BrowserRouter, Route, Routes } from "react-router-dom";

import RouteGuard from "./components/organisms/RouteGuard";
import { UserPage } from "./components/pages/user/UserPage";
import { useInitAuth } from "./hooks/auth/useInitAuth";
import { CardListPage } from "./components/pages/card/CardListPage";
import { CardPage } from "./components/pages/card/CardPage";
import { AppToaster } from "./components/atoms/Toaster";

function App() {
  useInitAuth();
  return (
    <BrowserRouter>
      <AppToaster />

      <Routes>
        {/* --- Auth only --- */}
        <Route element={<RouteGuard type="protected" />}>
          {/* --- User --- */}
          <Route path="/profile" element={<UserPage />} />
          <Route path="/users/:id" element={<UserPage />} />

          {/* --- Card --- */}
          <Route path="/cards/:id" element={<CardPage />} />
          <Route path="/cards" element={<CardListPage />} />
        </Route>

        <Route path="/" element={<CardListPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
