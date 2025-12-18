import { baseApi } from "../api";
import type { ApiResponseWithPagination } from "../../../types/ApiResponse.type";
import type { Transaction } from "../../../types/payment/payment.type";
import type { GetPaginatedParams } from "../../../types/pagination.type";

const transactionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyTransactionsPaginated: builder.query<
      ApiResponseWithPagination<Transaction[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search }) => ({
        url: "/transactions/my",
        method: "GET",
        params: { page, limit, search },
      }),
      providesTags: ["Transaction"],
    }),
  }),
});

export const { useGetMyTransactionsPaginatedQuery } = transactionApi;
