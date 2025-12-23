import { useAuth } from "../../../../hooks/auth/useAuth";
import type {
  AuctionFullInfo,
  Bid,
} from "../../../../types/auctions/auction.type";
import { InfoField } from "../../../atoms/InfoField";
import { InfoContainer } from "../../../molecules/InfoContainer";

interface BidInfoProps {
  auction: AuctionFullInfo;
  maxBid: Bid | null;
}

export const BidInfo = ({ auction, maxBid }: BidInfoProps) => {
  const { userId } = useAuth();

  if (!maxBid && !auction.active) {
    return (
      <InfoContainer title="Current Max Bid">
        <div className="text-center text-gray-400">
          Auction ended with no bids
        </div>
      </InfoContainer>
    );
  }

  if (!maxBid) {
    return (
      <InfoContainer title="Current Max Bid">
        <div className="text-center">No bids yet</div>
      </InfoContainer>
    );
  }

  return (
    <InfoContainer title={auction.active ? "Current Max Bid" : "Winner"}>
      <div className="space-y-4">
        <InfoField label="Amount (cp)" value={maxBid.amount} />
        <InfoField
          label="Placed at"
          value={new Date(maxBid.created_at).toLocaleString()}
        />
        {!auction.active && maxBid && (
          <InfoField
            label={auction.active ? "Bid owner" : "Winner"}
            value={`${maxBid.user.login} ${
              userId === maxBid.user.id ? "(you)" : ""
            }`}
          />
        )}
      </div>
    </InfoContainer>
  );
};
