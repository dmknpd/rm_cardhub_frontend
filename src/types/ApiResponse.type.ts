import type { Pagination } from "./pagination.type";

export interface ApiResponse<T> {
  message: string;
  data?: T;
}

export interface ApiResponseWithPagination<T> {
  message: string;
  data?: T;
  pagination: Pagination;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}
