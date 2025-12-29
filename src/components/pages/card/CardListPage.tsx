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
import type { Filters } from "../../../types/pagination.type";
import { CardFiltersBlock } from "../../molecules/card/CardFiltersBlock";
import { CardSortSelect } from "../../molecules/card/CardSortSelect";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CardListPage = () => {
  const { isAdmin } = useAuth();

  const { t } = useI18n();

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [filters, setFilters] = useState<Filters>({});

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetCardsPaginatedQuery({
    page,
    limit,
    search,
    sortBy,
    sortDir,
    filters,
  });

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("cards.title")} />;
  }

  const cards = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("cards.allCards")}>
        {isAdmin && <CreateCardModal />}
      </SectionHeader>
      <div className="space-y-8">
        <div className="flex justify-between gap-2">
          <div className="max-w-md flex-1">
            <SearchInput search={search} setSearch={setSearch} />
          </div>
          <div className="max-w-xs">
            <CardSortSelect
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortDir={sortDir}
              setSortDir={setSortDir}
            />
          </div>
        </div>
        <div className="flex gap-2 max-[500px]:justify-center max-[500px]:flex-col max-[500px]:gap-8">
          <CardFiltersBlock filters={filters} setFilters={setFilters} />

          <CardList
            cards={cards}
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
    </Layout>
  );
};
