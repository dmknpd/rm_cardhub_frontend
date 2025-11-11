import { baseApi } from "../api";
import type { ApiResponseWithPagination } from "../../../types/ApiResponse.type";
import type { Card } from "../../../types/card/card.type";

interface GetCardsParams {
  page?: number;
  limit?: number;
}

const cardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCardsPaginated: builder.query<
      ApiResponseWithPagination<Card[]>,
      GetCardsParams
    >({
      query: ({ page = 1, limit = 20 }) => ({
        url: "/cards",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["Card"],
    }),
  }),
});

export const { useGetCardsPaginatedQuery } = cardApi;
