import { Pagination } from "../../molecules/Pagination";
import type { Auction } from "../../../types/auctions/auction.type";
import { AuctionListItem } from "./AuctionListItem";
import { useI18n } from "../../../hooks/i18n/useI18n";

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
  const { t } = useI18n();

  const isPaginated = !!(currentPage && totalPages && onPageChange);
  const isEmpty = auctions.length === 0;

  return (
    <div className="space-y-8 w-full">
      {isEmpty ? (
        <div className="text-center text-gray-400 py-12">
          {t("errors.nothingFound")}
        </div>
      ) : (
        <ul className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 justify-items-center">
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
