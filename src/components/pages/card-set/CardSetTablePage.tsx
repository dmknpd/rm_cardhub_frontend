import { useEffect, useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useAuth } from "../../../hooks/auth/useAuth";
import { CardSetTable } from "../../organisms/card-set/CardSetTable";
import { useGetCardSetsPaginatedQuery } from "../../../services/api/card-set/card-set.api";
import { CreateCardSetModal } from "../../organisms/card-set/CreateCardSetModal";
import { SearchInput } from "../../molecules/SearchInput";
import { SortSelect } from "../../molecules/SortSelect";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const CardSetTablePage = () => {
  const { t } = useI18n();

  const { isAdmin } = useAuth();

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetCardSetsPaginatedQuery({
    page,
    limit,
    search,
    sortBy,
    sortDir,
  });

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("cardSets.single")} />;
  }

  const cardSets = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("cardSets.allCardSets")}>
        {isAdmin && <CreateCardSetModal />}
      </SectionHeader>

      <div className="space-y-8">
        <div className="flex justify-between gap-2">
          <div className="max-w-md flex-1">
            <SearchInput search={search} setSearch={setSearch} />
          </div>
          <div className="max-w-xs">
            <SortSelect
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortDir={sortDir}
              setSortDir={setSortDir}
            />
          </div>
        </div>
        <CardSetTable
          cardSets={cardSets}
          isAdmin={isAdmin}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </Layout>
  );
};
