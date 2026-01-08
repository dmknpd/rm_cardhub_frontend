import { BrowserRouter, Route, Routes } from "react-router-dom";

import RouteGuard from "./components/organisms/RouteGuard";
import { UserPage } from "./components/pages/user/UserPage";
import { useInitAuth } from "./hooks/auth/useInitAuth";
import { CardListPage } from "./components/pages/card/CardListPage";
import { CardPage } from "./components/pages/card/CardPage";
import { AppToaster } from "./components/atoms/Toaster";
import { NotFoundPage } from "./components/templates/NotFoundPage";
import { LocationTablePage } from "./components/pages/card/location/LocationTablePage";
import { EpisodeTablePage } from "./components/pages/card/episode/EpisodeTablePage";
import { UserTablePage } from "./components/pages/user/UserTablePage";
import { UserCardListPage } from "./components/pages/user/user-card/UserCardListPage";
import { CardSetTablePage } from "./components/pages/card-set/CardSetTablePage";
import { CardSetPage } from "./components/pages/card-set/CardSetPage";
import { UserCardSetTablePage } from "./components/pages/card-set/UserCardSetTablePage";
import { AuctionListPage } from "./components/pages/auction/AuctionListPage";
import { AuctionPage } from "./components/pages/auction/AuctionPage";
import { ChatPage } from "./components/pages/chat/ChatPage";
import { SocketProvider } from "./providers/SocketProvider";
import { PaymentSuccessPage } from "./components/pages/payment/PaymentSuccessPage";
import { PaymentCancelPage } from "./components/pages/payment/PaymentCancelPage";
import { UserTransactionTablePage } from "./components/pages/payment/UserTransactionTablePage";
import { HomePage } from "./components/pages/HomePage";
import { NotificationListPage } from "./components/pages/notification/NotificationListPage";
import { EmailConfirmationPage } from "./components/pages/auth/EmailConfirmationPage";

function App() {
  useInitAuth();
  return (
    <BrowserRouter>
      <AppToaster />
      <SocketProvider>
        <Routes>
          {/* --- Auth only --- */}
          <Route element={<RouteGuard type="protected" />}>
            {/* --- UserCard --- */}
            <Route path="/profile/cards" element={<UserCardListPage />} />
            <Route path="/users/:id/cards" element={<UserCardListPage />} />

            {/* --- User --- */}
            <Route path="/profile" element={<UserPage />} />
            <Route path="/users/:id" element={<UserPage />} />
            <Route path="/users" element={<UserTablePage />} />

            {/* --- Card --- */}
            <Route path="/cards/:id" element={<CardPage />} />
            <Route path="/cards" element={<CardListPage />} />

            {/* --- Location --- */}
            <Route path="/locations" element={<LocationTablePage />} />

            {/* --- Episode --- */}
            <Route path="/episodes" element={<EpisodeTablePage />} />

            {/* --- Card Set --- */}
            <Route path="/card-sets" element={<CardSetTablePage />} />
            <Route
              path="/profile/card-sets"
              element={<UserCardSetTablePage />}
            />
            <Route
              path="/users/:id/card-sets"
              element={<UserCardSetTablePage />}
            />
            <Route path="/card-sets/:id" element={<CardSetPage />} />

            {/* Auction */}
            <Route path="/auctions/:id" element={<AuctionPage />} />
            <Route path="/auctions" element={<AuctionListPage />} />

            {/* Chat */}
            <Route path="/chats" element={<ChatPage />} />

            {/* Payments */}
            <Route path="/payment/success" element={<PaymentSuccessPage />} />
            <Route path="/payment/cancel" element={<PaymentCancelPage />} />
            <Route
              path="/profile/transactions"
              element={<UserTransactionTablePage />}
            />

            {/* Notifications */}
            <Route path="/notifications" element={<NotificationListPage />} />
          </Route>

          {/* --- Public --- */}
          <Route path="/" element={<HomePage />} />

          {/* Email Confirmation */}
          <Route path="/confirm" element={<EmailConfirmationPage />} />

          {/* --- Not Found --- */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </SocketProvider>
    </BrowserRouter>
  );
}

export default App;
