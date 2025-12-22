import { AuctionList } from "./AuctionList";
import { SectionHeader } from "../../atoms/SectionHeader";
import { Loader } from "../../atoms/Loader";
import { useGetRandomActiveAuctionsQuery } from "../../../services/api/auction/auction.api";

export const RandomAuctionList = () => {
  const { data, isLoading } = useGetRandomActiveAuctionsQuery();

  const auctions = data?.data || [];

  return (
    <div className="flex flex-col gap-4">
      <SectionHeader title="Random Active Auctions" />
      {isLoading ? <Loader /> : <AuctionList auctions={auctions} />}
    </div>
  );
};
