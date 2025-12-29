import clsx from "clsx";
import { pageCounter } from "../../utils/pageCounter";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const pages = pageCounter(currentPage, totalPages);

  return (
    <div className="flex justify-center">
      <div className="join">
        <button
          className="join-item btn hover:bg-turquoise-700/20 disabled:opacity-50 light:border-neutral-400 light:bg-neutral-200 light:text-black"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          «
        </button>

        {pages.map((page, index) =>
          page === "..." ? (
            <button
              key={index}
              disabled
              className="join-item btn btn-disabled disabled:opacity-50"
            >
              ...
            </button>
          ) : (
            <button
              key={index}
              className={clsx(
                "join-item btn light:border-neutral-400",
                currentPage === page
                  ? "btn-active bg-turquoise-700 light:bg-turquoise-500"
                  : "hover:bg-turquoise-700/20 light:bg-neutral-200 light:text-black"
              )}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          )
        )}

        <button
          className="join-item btn hover:bg-turquoise-700/20 disabled:opacity-50  light:border-neutral-400 light:bg-neutral-200 light:text-black"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          »
        </button>
      </div>
    </div>
  );
};
