import { InfoField } from "../../atoms/InfoField";
import { InfoContainer } from "../../molecules/InfoContainer";
import type { AuctionFullInfo } from "../../../types/auctions/auction.type";
import { useI18n } from "../../../hooks/i18n/useI18n";

interface AuctionInfoProps {
  auction: AuctionFullInfo;
}

export const AuctionInfo = ({ auction }: AuctionInfoProps) => {
  const { t } = useI18n();

  const status = auction.active ? (
    <div className="badge badge-accent">{t("auctions.status.active")}</div>
  ) : auction.canceled ? (
    <div className="badge badge-error">{t("auctions.status.canceled")}</div>
  ) : (
    <div className="badge badge-error">{t("auctions.status.ended")}</div>
  );

  return (
    <InfoContainer
      title={t("auctions.auctionBy", { name: auction.createdBy.login })}
    >
      <div className="space-y-4">
        <InfoField label={t("common.status")} value={status} />

        <InfoField
          label={t("auctions.startedAt")}
          value={`${new Date(
            auction.created_at
          ).toLocaleTimeString()}, ${new Date(
            auction.created_at
          ).toLocaleDateString()}`}
        />
        <InfoField
          label={t("auctions.endsAt")}
          value={`${new Date(
            auction.end_time
          ).toLocaleTimeString()}, ${new Date(
            auction.end_time
          ).toLocaleDateString()}`}
        />
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Info</h2>
          <InfoField
            label={t("auctions.form.startPrice")}
            value={auction.start_price}
          />
          <InfoField
            label={t("auctions.form.minBidStep")}
            value={auction.min_bid_step}
          />
          {auction.max_bid && (
            <InfoField
              label={t("auctions.form.maxBid")}
              value={auction.max_bid}
            />
          )}
        </div>
      </div>
    </InfoContainer>
  );
};
