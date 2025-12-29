import { useState } from "react";
import { useAuth } from "../../../hooks/auth/useAuth";
import { useGetUsersPaginatedQuery } from "../../../services/api/user/user.api";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { UserTable } from "../../organisms/user/UserTable";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { SearchInput } from "../../molecules/SearchInput";
import { SortSelect } from "../../molecules/SortSelect";

export const UserTablePage = () => {
  const { t } = useI18n();

  const { isAdmin } = useAuth();

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetUsersPaginatedQuery({
    page,
    limit,
    search,
    sortBy,
    sortDir,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("users.single")} />;
  }

  const users = data.data;
  const totalPages = data.pagination.totalPages;

  const sortOptions = [
    { label: "Name (A-Z)", value: "login.ASC" },
    { label: "Name (Z-A)", value: "login.DESC" },

    { label: "Rating (High → Low)", value: "rating.DESC" },
    { label: "Rating (Low → High)", value: "rating.ASC" },
  ];

  return (
    <Layout>
      <SectionHeader title={t("users.allUsers")}></SectionHeader>
      <div className="space-y-8">
        <div className="flex justify-between gap-2">
          <div className="max-w-md flex-1">
            <SearchInput search={search} setSearch={setSearch} />
          </div>
          <div className="max-w-xs">
            <SortSelect
              options={sortOptions}
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortDir={sortDir}
              setSortDir={setSortDir}
            />
          </div>
        </div>
        <UserTable
          users={users}
          isAdmin={isAdmin}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </Layout>
  );
};
