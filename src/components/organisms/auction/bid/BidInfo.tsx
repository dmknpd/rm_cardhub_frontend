import { useAuth } from "../../../../hooks/auth/useAuth";
import { useI18n } from "../../../../hooks/i18n/useI18n";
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
  const { t } = useI18n();

  const { userId } = useAuth();

  if (!auction.active && auction.canceled) {
    return (
      <InfoContainer title={t("auctions.currentMaxBid")}>
        <div className="text-center text-gray-400">
          {t("auctions.auctionCanceled")}
        </div>
      </InfoContainer>
    );
  }

  if (!maxBid && !auction.active) {
    return (
      <InfoContainer title={t("auctions.currentMaxBid")}>
        <div className="text-center text-gray-400">
          {t("auctions.auctionEndedWithNoBids")}
        </div>
      </InfoContainer>
    );
  }

  if (!maxBid) {
    return (
      <InfoContainer title={t("auctions.currentMaxBid")}>
        <div className="text-center">{t("auctions.noBids")}</div>
      </InfoContainer>
    );
  }

  return (
    <InfoContainer
      title={
        auction.active ? t("auctions.currentMaxBid") : t("auctions.winner")
      }
    >
      <div className="space-y-4">
        <InfoField label={t("auctions.amount")} value={maxBid.amount} />
        <InfoField
          label={t("auctions.placedAt")}
          value={new Date(maxBid.created_at).toLocaleString()}
        />
        {!auction.active && maxBid && (
          <InfoField
            label={
              auction.active ? t("auctions.bidOwner") : t("auctions.winner")
            }
            value={`${maxBid.user.login} ${
              userId === maxBid.user.id ? t("auctions.you") : ""
            }`}
          />
        )}
      </div>
    </InfoContainer>
  );
};
