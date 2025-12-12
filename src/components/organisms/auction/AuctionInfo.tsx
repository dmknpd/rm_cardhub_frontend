import { InfoField } from "../../atoms/InfoField";
import { InfoContainer } from "../../molecules/InfoContainer";
import type { AuctionFullInfo } from "../../../types/auctions/auction.type";

interface AuctionInfoProps {
  auction: AuctionFullInfo;
}

export const AuctionInfo = ({ auction }: AuctionInfoProps) => {
  return (
    <InfoContainer title={`Auction by ${auction.createdBy.login}`}>
      <div className="space-y-4">
        <InfoField label="Status" value={auction.active ? "Active" : "Ended"} />

        <InfoField
          label="Started"
          value={`${new Date(
            auction.created_at
          ).toLocaleTimeString()}, ${new Date(
            auction.created_at
          ).toLocaleDateString()}`}
        />
        <InfoField
          label="End time"
          value={`${new Date(
            auction.end_time
          ).toLocaleTimeString()}, ${new Date(
            auction.end_time
          ).toLocaleDateString()}`}
        />
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Info</h2>
          <InfoField label="Start Price" value={auction.start_price} />
          <InfoField label="Min Step" value={auction.min_bid_step} />
          <InfoField label="Max Bid" value={auction.max_bid} />
        </div>
      </div>
    </InfoContainer>
  );
};
