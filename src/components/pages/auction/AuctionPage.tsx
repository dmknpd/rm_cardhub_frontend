import { useParams } from "react-router-dom";
import { Layout } from "../../templates/Layout";
import { NotFoundPage } from "../../templates/NotFoundPage";
import { LoadingPage } from "../../templates/LoadingPage";
import { CardItem } from "../../organisms/card/CardItem";
import { useGetAuctionByIdQuery } from "../../../services/api/auction/auction.api";
import { AuctionInfoBlock } from "../../organisms/auction/AuctionInfoBlock";
import { BidInfo } from "../../organisms/auction/bid/BidInfo";
import { AuctionBidPanel } from "../../organisms/auction/AuctionBidPanel";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { CardPriceChart } from "../../organisms/card/CardPriceChart";

export const AuctionPage = () => {
  const { t } = useI18n();

  const { id } = useParams();
  const numId = Number(id);

  const { data, isError, isLoading } = useGetAuctionByIdQuery(numId, {
    pollingInterval: 4000,
    skip: !numId || isNaN(numId),
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  if (isLoading) {
    return <LoadingPage />;
  }

  if (isError || !data?.data) {
    return <NotFoundPage entity={t("auctions.single")} />;
  }

  const auction = data.data.auction;
  const card = auction.userCard.card;
  const maxBid = data.data.maxBid;

  return (
    <Layout>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="flex justify-center">
            <div className="w-full h-fit md:sticky md:top-20 flex flex-col gap-8 items-center">
              <CardItem card={card} />
              <BidInfo auction={auction} maxBid={maxBid} />
            </div>
          </div>

          <div className="flex flex-col items-center w-full gap-6">
            <AuctionBidPanel auction={auction} maxBid={maxBid} />
            <AuctionInfoBlock auction={auction} />
            <CardPriceChart cardId={card.id} />
          </div>
        </div>
      </div>
    </Layout>
  );
};
