import { Navigate, useLocation, useParams } from "react-router-dom";

import { Layout } from "../../templates/Layout";
import { useAuth } from "../../../hooks/auth/useAuth";
import { useGetUserQuery } from "../../../services/api/user/user.api";
import { UserInfoBlock } from "../../organisms/user/UserInfoBlock";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { UserLinksBlock } from "../../organisms/user/UserLinksBlock";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const UserPage = () => {
  const { t } = useI18n();

  const { id } = useParams();
  const { userId, isAdmin } = useAuth();
  const { pathname } = useLocation();

  const isProfilePage = pathname === "/profile";
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;
  const isValidTargetId = targetId && !isNaN(targetId);

  const { data, isError, isLoading } = useGetUserQuery(targetId!, {
    skip: !isValidTargetId,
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

  return (
    <Layout>
      <div className="space-y-6">
        <UserInfoBlock
          user={user}
          isAdmin={isAdmin}
          isProfilePage={isProfilePage}
        />

        <UserLinksBlock userId={user.id} />
      </div>
    </Layout>
  );
};
