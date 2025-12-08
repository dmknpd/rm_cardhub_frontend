import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useAuth } from "../../../hooks/auth/useAuth";
import { CardSetTable } from "../../organisms/card-set/CardSetTable";
import { useGetCardSetsPaginatedQuery } from "../../../services/api/card-set/card-set.api";

export const CardSetsListPage = () => {
  const { isAdmin } = useAuth();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetCardSetsPaginatedQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Cards" />;
  }

  const cardSets = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title="All Card Sets">
        {/* {isAdmin && <CreateCardModal />} */}
      </SectionHeader>
      <CardSetTable
        cardSets={cardSets}
        isAdmin={isAdmin}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};
