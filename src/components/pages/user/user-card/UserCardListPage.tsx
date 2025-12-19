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
import { SortSelect } from "../../../molecules/SortSelect";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../../types/card/card.type";
import { FiltersBlock } from "../../../molecules/FiltersBlock";
import type { Filters } from "../../../../types/pagination.type";

export const UserCardListPage = () => {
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
    return <NotFoundPage entity="User Cards" />;
  }
  const user = data.data.user;
  const userCards = data.data.userCards;
  const cards = userCards.map((userCard) => ({
    ...userCard.card,
    created_at: userCard.obtained_at,
  }));
  const totalPages = data.pagination.totalPages;

  const sortOptions = [
    { label: "Name (A-Z)", value: "name.ASC" },
    { label: "Name (Z-A)", value: "name.DESC" },

    { label: "Rarity (Common → Legendary)", value: "rarity.ASC" },
    { label: "Rarity (Legendary → Common)", value: "rarity.DESC" },

    { label: "Oldest first", value: "obtained_at.ASC" },
    { label: "Newest first", value: "obtained_at.DESC" },
  ];

  const filterOptions = [
    { label: "Rarity", value: "rarity", options: CardRarityEnum },
    {
      label: "Character Type",
      value: "character_type",
      options: CharacterTypeEnum,
    },
  ];

  return (
    <Layout>
      <SectionHeader title={isProfilePage ? "My Cards" : `${user.login} Cards`}>
        {isAdmin && <AddUserCardModal userId={targetId!} />}
      </SectionHeader>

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
        <div className="flex gap-2 max-[500px]:justify-center max-[500px]:flex-col max-[500px]:gap-8">
          <FiltersBlock
            filterOptions={filterOptions}
            filters={filters}
            setFilters={setFilters}
          />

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
