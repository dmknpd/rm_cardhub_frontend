import { useEffect, useState } from "react";
import { LoadingPage } from "../../../templates/LoadingPage";
import { NotFoundPage } from "../../../templates/NotFoundPage";
import { Layout } from "../../../templates/Layout";
import { SectionHeader } from "../../../atoms/SectionHeader";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { useGetLocationsPaginatedQuery } from "../../../../services/api/card/location/location.api";
import { LocationTable } from "../../../organisms/card/location/LocationTable";
import { CreateLocationModal } from "../../../organisms/card/location/CreateLocationModal";
import { SearchInput } from "../../../molecules/SearchInput";
import { SortSelect } from "../../../molecules/SortSelect";
import { useI18n } from "../../../../hooks/i18n/useI18n";

export const LocationTablePage = () => {
  const { t } = useI18n();

  const { isAdmin } = useAuth();

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetLocationsPaginatedQuery({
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
    return <NotFoundPage entity={t("locations.single")} />;
  }

  const locations = data.data;
  const totalPages = data.pagination.totalPages;

  return (
    <Layout>
      <SectionHeader title={t("locations.allLocations")}>
        {isAdmin && <CreateLocationModal />}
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
        <LocationTable
          locations={locations}
          isAdmin={isAdmin}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </Layout>
  );
};
