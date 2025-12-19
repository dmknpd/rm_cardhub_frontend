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
import { SortSelect } from "../../molecules/SortSelect";
import type { Filters } from "../../../types/pagination.type";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../types/card/card.type";
import { FiltersBlock } from "../../molecules/FiltersBlock";

export const CardListPage = () => {
  const { isAdmin } = useAuth();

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
    return <NotFoundPage entity="Cards" />;
  }

  const cards = data.data;
  const totalPages = data.pagination.totalPages;

  const sortOptions = [
    { label: "Name (A-Z)", value: "name.ASC" },
    { label: "Name (Z-A)", value: "name.DESC" },

    { label: "Rarity (Common → Legendary)", value: "rarity.ASC" },
    { label: "Rarity (Legendary → Common)", value: "rarity.DESC" },

    { label: "Oldest first", value: "created_at.ASC" },
    { label: "Newest first", value: "created_at.DESC" },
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
      <SectionHeader title="All Cards">
        {isAdmin && <CreateCardModal />}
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
