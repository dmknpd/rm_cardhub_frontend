import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useGetCompletedCardSetsByUserQuery } from "../../../services/api/card-set/card-set.api";
import { CompletedCardSetByUserTable } from "../../organisms/card-set/CompletedCardSetByUserTable";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { useAuth } from "../../../hooks/auth/useAuth";

export const UserCardSetTablePage = () => {
  const { id } = useParams();
  const { userId } = useAuth();
  const { pathname } = useLocation();

  const isProfilePage = pathname.includes("/profile");
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;
  const isValidTargetId = targetId && !isNaN(targetId);

  const { data, isLoading, isError } = useGetCompletedCardSetsByUserQuery(
    targetId!,
    { skip: !isValidTargetId }
  );

  if (numId === userId) {
    return <Navigate to="/profile/card-sets" replace />;
  }

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Completed Card Sets" />;
  }

  const cardSets = data.data.cardSets;
  const user = data.data.user;

  return (
    <Layout>
      <SectionHeader
        title={
          isProfilePage
            ? "My Completed Card Sets"
            : `${user.login} Completed Card Sets`
        }
      ></SectionHeader>
      <CompletedCardSetByUserTable cardSets={cardSets} />
    </Layout>
  );
};
