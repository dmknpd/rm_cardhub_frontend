import { CardItem } from "../card/CardItem";
import type { Auction } from "../../../types/auctions/auction.type";
import clsx from "clsx";
import { getSecondsLeft } from "../../../utils/calculateTimeLeft";
import { Countdown } from "../../molecules/auction/Countdown";
import { useI18n } from "../../../hooks/i18n/useI18n";
import { CardListItem } from "../card/CardListItem";
import { useState } from "react";

interface AuctionListItemProps {
  auction: Auction;
}

export const AuctionListItem = ({ auction }: AuctionListItemProps) => {
  const { t } = useI18n();
  const [isEnded, setIsEnded] = useState(
    getSecondsLeft(auction.end_time) === 0
  );

  const card = auction.userCard.card;
  const seller = auction.createdBy;

  const isCanceled = auction.canceled;

  const cardForRender = {
    ...card,
    isCollected: !isEnded && auction.active ? card.isCollected : false,
  };

  return (
    <CardListItem linkTo={`/auctions/${auction.id}`}>
      <div className="relative">
        <CardItem card={cardForRender} />

        {/* Countdown */}
        <div
          className={clsx(
            "absolute top-[9px] right-3 badge badge-lg text-sm font-bold",
            isEnded ? "badge-error" : "badge-accent"
          )}
        >
          {isCanceled ? (
            t("auctions.status.canceled")
          ) : isEnded ? (
            t("auctions.status.ended")
          ) : (
            <Countdown
              endTime={auction.end_time}
              onEnd={() => setIsEnded(true)}
            />
          )}
        </div>

        {/* Seller */}
        <div className="absolute bottom-3 left-3 right-3 z-20">
          <div className="bg-black/70 light:bg-neutral-300 light:border-neutral-400 light:border light:text-black backdrop-blur rounded-lg px-3 py-1.5 text-white text-md text-center font-medium shadow-lg truncate">
            {t("auctions.seller")}:{" "}
            <span className={clsx(seller.id === 1 && "text-amber-400")}>
              {seller.login}
            </span>
          </div>
        </div>
      </div>
    </CardListItem>
  );
};
