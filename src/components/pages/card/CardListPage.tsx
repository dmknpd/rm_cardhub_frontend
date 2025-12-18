import { useEffect, useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { CardList } from "../../organisms/card/CardList";
import { useGetCardsPaginatedQuery } from "../../../services/api/card/card.api";
import { SectionHeader } from "../../atoms/SectionHeader";
import { CreateCardModal } from "../../organisms/card/CreateCardModal";
import { useAuth } from "../../../hooks/auth/useAuth";
import { SearchInput } from "../../molecules/SearchInput";

export const CardListPage = () => {
  const { isAdmin } = useAuth();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetCardsPaginatedQuery({
    page,
    limit,
    search,
  });

  useEffect(() => {
    setPage(1);
  }, [search]);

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
      <SectionHeader title="All Cards">
        {isAdmin && <CreateCardModal />}
      </SectionHeader>
      <div className="space-y-6">
        <div className="max-w-md">
          <SearchInput search={search} setSearch={setSearch} />
        </div>
        <CardList
          cards={cards}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </Layout>
  );
};
