import { NavLink } from "react-router-dom";
import { CardItem } from "../card/CardItem";
import type { Auction } from "../../../types/auctions/auction.type";
import clsx from "clsx";
import { useEffect, useState } from "react";

interface AuctionListItemProps {
  auction: Auction;
}

export const AuctionListItem = ({ auction }: AuctionListItemProps) => {
  const card = auction.userCard.card;
  const seller = auction.createdBy.login;

  const calculateTimeLeft = () => {
    const diff = new Date(auction.end_time).getTime() - Date.now();
    if (diff <= 0) return "Ended";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h ${minutes}m left`;
    if (minutes > 0) return `${minutes}m ${seconds}s left`;
    return `${seconds}s left`;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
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
