import { InfoField } from "../../atoms/InfoField";
import { InfoContainer } from "../../molecules/InfoContainer";
import type { Bid } from "../../../types/auctions/auction.type";

interface BidsInfoProps {
  bids: Bid[];
}

export const BidsInfo = ({ bids }: BidsInfoProps) => {
  if (!bids || bids.length === 0) {
    return (
      <InfoContainer title="Bids">
        <div>No bids yet</div>
      </InfoContainer>
    );
  }

  const maxBid = bids.reduce((prev, current) =>
    current.amount > prev.amount ? current : prev
  );

  return (
    <>
      <InfoContainer title="Current Max Bid">
        <div className="space-y-4">
          <InfoField label="Amount (cp)" value={maxBid.amount} />
          <InfoField
            label="Placed at"
            value={new Date(maxBid.created_at).toLocaleString()}
          />
        </div>
      </InfoContainer>

      <InfoContainer title="Bids History">
        <div className="space-y-8">
          {bids.map((bid) => (
            <div key={bid.id} className="space-y-4">
              <InfoField label="Amount (cp)" value={bid.amount} />
              <InfoField
                label="Placed at"
                value={new Date(bid.created_at).toLocaleString()}
              />
            </div>
          ))}
        </div>
      </InfoContainer>
    </>
  );
};
