import { NavLink } from "react-router-dom";
import { CardItem } from "../card/CardItem";
import type { Auction } from "../../../types/auctions/auction.type";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { calculateTimeLeft } from "../../../utils/calculateTimeLeft";

interface AuctionListItemProps {
  auction: Auction;
}

export const AuctionListItem = ({ auction }: AuctionListItemProps) => {
  const card = auction.userCard.card;
  const seller = auction.createdBy.login;

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(auction.end_time));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(auction.end_time));
    }, 1000);

    return () => clearInterval(interval);
  }, [auction.end_time]);

  const isEnded = timeLeft === "Ended";

  const cardForRender = {
    ...card,
    isCollected: !isEnded && auction.active ? card.isCollected : false,
  };

  return (
    <li className="list-none transition-all duration-300 hover:scale-105">
      <NavLink to={`/auctions/${auction.id}`}>
        <div className="relative">
          <CardItem card={cardForRender} />

          {/* Timer */}
          <div
            className={clsx(
              "absolute top-[9px] right-3 badge badge-lg text-sm font-bold",
              timeLeft === "Ended" ? "badge-error" : "badge-success"
            )}
          >
            {timeLeft}
          </div>

          {/* Seller */}
          <div className="absolute bottom-3 left-3 right-3 z-20">
            <div className="bg-black/70 backdrop-blur rounded-lg px-3 py-1.5 text-white text-sm text-center font-medium shadow-lg truncate">
              Seller: {seller}
            </div>
          </div>
        </div>
      </NavLink>
    </li>
  );
};
