export interface Pagination {
  total: number;
  page: number;
  totalPages: number;
  limit: number;
}

export interface GetPaginatedParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortDir?: "ASC" | "DESC";
  filters?: Filters;
}

export type Filters = Record<string, string[]>;
