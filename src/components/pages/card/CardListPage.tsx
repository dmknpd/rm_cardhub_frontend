import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { CardList } from "../../organisms/card/CardList";
import { useGetCardsPaginatedQuery } from "../../../services/api/card/card.api";
import { SectionHeader } from "../../atoms/SectionHeader";

export const CardListPage = () => {
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetCardsPaginatedQuery({
    page,
    limit,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Cards" />;
  }

  const cards = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title="All Cards" />
      <CardList
        cards={cards}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};
