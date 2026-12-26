import { InfoField } from "../../../atoms/InfoField";
import { InfoContainer } from "../../../molecules/InfoContainer";
import type { Bid } from "../../../../types/auctions/auction.type";

interface BidsInfoProps {
  bids: Bid[];
}

export const BidsHistoryInfo = ({ bids }: BidsInfoProps) => {
  if (!bids || bids.length === 0) {
    return (
      <InfoContainer title="Bids">
        <div className="text-center">No bids yet</div>
      </InfoContainer>
    );
  }

  return (
    <InfoContainer title="Bids">
      <div className="space-y-8">
        {bids.map((bid) => (
          <div key={bid.id} className="space-y-4">
            <InfoField label="Amount (cp)" value={bid.amount} />
            <InfoField
              label="Placed at"
              value={`${new Date(
                bid.created_at
              ).toLocaleTimeString()}, ${new Date(
                bid.created_at
              ).toLocaleDateString()}`}
            />
          </div>
        ))}
      </div>
    </InfoContainer>
  );
};
