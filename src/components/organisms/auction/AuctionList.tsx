import { Pagination } from "../../molecules/Pagination";
import type { Auction } from "../../../types/auctions/auction.type";

interface AuctionListProps {
  auctions: Auction[];
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

export const AuctionList = ({
  auctions,
  currentPage,
  totalPages,
  onPageChange,
}: AuctionListProps) => {
  const isPaginated = currentPage && totalPages && onPageChange;

  return (
    <div className="space-y-8">
      <ul className="grid grid-cols-2 max-[480px]:mx-auto max-[480px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
        {auctions.map((auction) => (
          <li key={auction.id}>
            <div>{auction.userCard.card.name}</div>
          </li>
        ))}
      </ul>

      {isPaginated && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};
