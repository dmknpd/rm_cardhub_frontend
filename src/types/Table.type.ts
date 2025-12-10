export interface BaseTable {
  isAdmin?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
