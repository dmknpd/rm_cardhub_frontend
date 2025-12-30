import { Navigate, useLocation, useParams } from "react-router-dom";

import { Layout } from "../../templates/Layout";
import { useAuth } from "../../../hooks/auth/useAuth";
import { useGetUserQuery } from "../../../services/api/user/user.api";
import { UserInfoBlock } from "../../organisms/user/UserInfoBlock";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { UserLinksBlock } from "../../organisms/user/UserLinksBlock";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { UserCardInfoBlock } from "../../organisms/user/user-card/UserCardInfoBlock";
import { useGetUserCardsStatsQuery } from "../../../services/api/user/user-card/user-card.api";

export const UserPage = () => {
  const { t } = useI18n();

  const { id } = useParams();
  const { userId, isAdmin } = useAuth();
  const { pathname } = useLocation();

  const isProfilePage = pathname === "/profile";
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;

  const { data, isLoading, isError } = useGetUserQuery(targetId!, {
    skip: !targetId,
  });

  const { data: statsData } = useGetUserCardsStatsQuery(targetId!, {
    skip: !targetId,
  });

  if (numId === userId) {
    return <Navigate to="/profile" replace />;
  }

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("users.single")} />;
  }

  const user = data.data;
  const userCardsStats = statsData?.data;
  return (
    <Layout>
      <div className="space-y-6">
        <UserInfoBlock
          user={user}
          isAdmin={isAdmin}
          isProfilePage={isProfilePage}
        />

        <UserCardInfoBlock userCardsStats={userCardsStats} />

        <UserLinksBlock userId={user.id} />
      </div>
    </Layout>
  );
};
