import { useEffect, useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { AuctionList } from "../../organisms/auction/AuctionList";
import { useGetAuctionsPaginatedQuery } from "../../../services/api/auction/auction.api";
import { CreateAuctionModal } from "../../organisms/auction/CreateAuctionModal";
import { SearchInput } from "../../molecules/SearchInput";
import type { Filters } from "../../../types/pagination.type";
import {
  CardRarityEnum,
  CharacterTypeEnum,
} from "../../../types/card/card.type";
import { SortSelect } from "../../molecules/SortSelect";
import { FiltersBlock } from "../../molecules/FiltersBlock";

export const AuctionListPage = () => {
  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState<"ASC" | "DESC">("DESC");

  const [filters, setFilters] = useState<Filters>({});

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetAuctionsPaginatedQuery(
    {
      page,
      limit,
      search,
      sortBy,
      sortDir,
      filters,
    },
    {
      pollingInterval: 10000,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    }
  );

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity="Cards" />;
  }

  const auctions = data.data;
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
    { label: "Active", value: "active", options: ["true", "false"] },

    { label: "Rarity", value: "rarity", options: CardRarityEnum },
    {
      label: "Character Type",
      value: "character_type",
      options: CharacterTypeEnum,
    },
  ];

  return (
    <Layout>
      <SectionHeader title="All Auctions">
        <CreateAuctionModal />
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

          <AuctionList
            auctions={auctions}
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
    </Layout>
  );
};
