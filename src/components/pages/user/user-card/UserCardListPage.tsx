import { useEffect, useState } from "react";
import { LoadingPage } from "../../../templates/LoadingPage";
import { NotFoundPage } from "../../../templates/NotFoundPage";
import { SectionHeader } from "../../../atoms/SectionHeader";
import { Layout } from "../../../templates/Layout";
import { CardList } from "../../../organisms/card/CardList";
import { useGetUserCardsPaginatedQuery } from "../../../../services/api/user/user-card/user-card.api";
import { useAuth } from "../../../../hooks/auth/useAuth";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { AddUserCardModal } from "../../../organisms/user/user-card/AddUserCardModal";
import { SearchInput } from "../../../molecules/SearchInput";
import type { Filters } from "../../../../types/pagination.type";
import { CardFiltersBlock } from "../../../molecules/card/CardFiltersBlock";
import { CardSortSelect } from "../../../molecules/card/CardSortSelect";
import { useI18n } from "../../../../hooks/i18n/useI18n";

export const UserCardListPage = () => {
  const { t } = useI18n();

  const { isAdmin } = useAuth();

  const { id } = useParams();
  const { userId } = useAuth();
  const { pathname } = useLocation();

  const isProfilePage = pathname.includes("/profile");
  const numId = Number(id);

  const targetId = isProfilePage ? userId : numId;
  const isValidTargetId = targetId && !isNaN(targetId);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("obtained_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [filters, setFilters] = useState<Filters>({});

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetUserCardsPaginatedQuery(
    {
      id: targetId!,
      data: { page, limit, search, sortBy, sortDir, filters },
    },
    { skip: !isValidTargetId }
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (numId === userId) {
    return <Navigate to="/profile/cards" replace />;
  }

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("userCards.single")} />;
  }
  const user = data.data.user;
  const userCards = data.data.userCards;
  const cards = userCards.map((userCard) => ({
    ...userCard.card,
    created_at: userCard.obtained_at,
  }));
  const totalPages = data.pagination.totalPages;

  const sortOptions = [
    { label: "Oldest first", value: "obtained_at.ASC" },
    { label: "Newest first", value: "obtained_at.DESC" },
  ];

  return (
    <Layout>
      <SectionHeader
        title={
          isProfilePage
            ? t("userCards.myCards")
            : t("userCards.userCards", { name: user.login })
        }
      >
        {isAdmin && <AddUserCardModal userId={targetId!} />}
      </SectionHeader>

      <div className="space-y-8">
        <div className="flex justify-between gap-2">
          <div className="max-w-md flex-1">
            <SearchInput search={search} setSearch={setSearch} />
          </div>
          <div className="max-w-xs">
            <CardSortSelect
              options={sortOptions}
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
