import { Pagination } from "../../molecules/Pagination";
import type { Auction } from "../../../types/auctions/auction.type";
import { AuctionListItem } from "./AuctionListItem";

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
  const isPaginated = !!(currentPage && totalPages && onPageChange);
  const isEmpty = auctions.length === 0;

  return (
    <div className="space-y-8">
      {isEmpty ? (
        <div className="text-center text-gray-400 py-12">Nothing found</div>
      ) : (
        <ul className="grid grid-cols-2 max-[480px]:mx-auto max-[480px]:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
          {auctions.map((auction) => (
            <AuctionListItem auction={auction} key={auction.id} />
          ))}
        </ul>
      )}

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
