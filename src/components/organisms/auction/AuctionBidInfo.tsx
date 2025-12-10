import type { AuctionFullInfo } from "../../../types/auctions/auction.type";
import { InfoField } from "../../atoms/InfoField";
import { InfoContainer } from "../../molecules/InfoContainer";

interface CurrentMaxBidInfoProps {
  auction: AuctionFullInfo;
}

export const AuctionBidInfo = ({ auction }: CurrentMaxBidInfoProps) => {
  const bids = auction.bids;

  if (!bids || bids.length === 0) {
    return (
      <InfoContainer title="Current Max Bid">
        <div className="text-center">No bids yet</div>
      </InfoContainer>
    );
  }

  const maxBid = bids.reduce((prev, current) =>
    current.amount > prev.amount ? current : prev
  );

  return (
    <InfoContainer title={auction.active ? "Current Max Bid" : "Winner"}>
      <div className="space-y-4">
        <InfoField label="Amount (cp)" value={maxBid.amount} />
        <InfoField
          label="Placed at"
          value={new Date(maxBid.created_at).toLocaleString()}
        />
        {!auction.active && bids.length > 0 && (
          <InfoField label="Winner" value={maxBid.user.login} />
        )}
      </div>
    </InfoContainer>
  );
};
