import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useGetCompletedCardSetsByUserQuery } from "../../../services/api/card-set/card-set.api";
import { CompletedCardSetByUserTable } from "../../organisms/card-set/CompletedCardSetByUserTable";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { useAuth } from "../../../hooks/auth/useAuth";
import { SortSelect } from "../../molecules/SortSelect";
import { SearchInput } from "../../molecules/SearchInput";
import { useEffect, useState } from "react";
import { useI18n } from "../../../hooks/i18n/useI18n";

export const UserCardSetTablePage = () => {
  const { t } = useI18n();

  const { id } = useParams();
  const { userId } = useAuth();
  const { pathname } = useLocation();

  const isProfilePage = pathname.includes("/profile");
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;
  const isValidTargetId = targetId && !isNaN(targetId);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetCompletedCardSetsByUserQuery(
    {
      id: targetId!,
      data: { page, limit, search, sortBy, sortDir },
    },
    { skip: !isValidTargetId }
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (numId === userId) {
    return <Navigate to="/profile/card-sets" replace />;
  }

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("cardSets.completed")} />;
  }

  const cardSets = data.data.cardSets;
  const user = data.data.user;

  return (
    <Layout>
      <SectionHeader
        title={
          isProfilePage
            ? t("cardSets.myCompleted")
            : t("cardSets.userCompleted", {
                name: user.login,
              })
        }
      />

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
        <CompletedCardSetByUserTable cardSets={cardSets} />
      </div>
    </Layout>
  );
};
