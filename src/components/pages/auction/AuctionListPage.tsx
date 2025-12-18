import { useEffect, useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { AuctionList } from "../../organisms/auction/AuctionList";
import { useGetAuctionsPaginatedQuery } from "../../../services/api/auction/auction.api";
import { CreateAuctionModal } from "../../organisms/auction/CreateAuctionModal";
import { SearchInput } from "../../molecules/SearchInput";

export const AuctionListPage = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetAuctionsPaginatedQuery(
    {
      page,
      limit,
      search,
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

  return (
    <Layout>
      <SectionHeader title="All Auctions">
        <CreateAuctionModal />
      </SectionHeader>

      <div className="space-y-6">
        <div className="max-w-md">
          <SearchInput search={search} setSearch={setSearch} />
        </div>
        <AuctionList
          auctions={auctions}
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </Layout>
  );
};
