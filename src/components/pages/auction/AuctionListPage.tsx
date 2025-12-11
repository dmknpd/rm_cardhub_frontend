import { useState } from "react";
import { LoadingPage } from "../../templates/LoadingPage";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { Layout } from "../../templates/Layout";
import { SectionHeader } from "../../atoms/SectionHeader";
import { useAuth } from "../../../hooks/auth/useAuth";
import { AuctionList } from "../../organisms/auction/AuctionList";
import { useGetAuctionsPaginatedQuery } from "../../../services/api/auction/auction.api";
import { CreateAuctionModal } from "../../organisms/auction/CreateAuctionModal";

export const AuctionListPage = () => {
  const { isAdmin } = useAuth();

  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError } = useGetAuctionsPaginatedQuery(
    {
      page,
      limit,
    },
    {
      pollingInterval: 20000,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    }
  );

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
        {isAdmin && <CreateAuctionModal />}
      </SectionHeader>
      <AuctionList
        auctions={auctions}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </Layout>
  );
};
