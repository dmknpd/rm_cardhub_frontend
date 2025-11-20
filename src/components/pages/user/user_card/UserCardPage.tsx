import { useState } from "react";
import { LoadingPage } from "../../../templates/LoadingPage";
import { NotFoundPage } from "../../../templates/NotFoundPage";
import { SectionHeader } from "../../../atoms/SectionHeader";
import { Layout } from "../../../templates/Layout";
import { CardList } from "../../../organisms/card/CardList";
import { useGetUserCardsPaginatedQuery } from "../../../../services/api/user/user_card/user-card.api";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { Navigate, useLocation, useParams } from "react-router-dom";

export const UserCardListPage = () => {
  const { id } = useParams();
  const { userId } = useAuth();
  const { pathname } = useLocation();

  const isProfilePage = pathname.includes("/profile");
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;
  const isValidTargetId = targetId && !isNaN(targetId);

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetUserCardsPaginatedQuery(
    {
      id: targetId!,
      data: { page, limit },
    },
    { skip: !isValidTargetId }
  );

  if (numId === userId) {
    return <Navigate to="/profile/cards" replace />;
  }

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Cards" />;
  }
  const user = data.data.user;
  const userCards = data.data.userCards;
  const cards = userCards.map((userCard) => ({
    ...userCard.card,
    created_at: userCard.obtained_at,
  }));
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader
        title={isProfilePage ? "My Cards" : `${user.login} Cards`}
      />
      <CardList
        cards={cards}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};
