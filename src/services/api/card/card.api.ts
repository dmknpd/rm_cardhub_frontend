import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { Card, CardFullInfo } from "../../../types/card/card.type";
import type { EditCardFormData } from "../../validation/card/edit-card.schema";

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
    getCardById: builder.query<ApiResponse<CardFullInfo>, number>({
      query: (id) => ({
        url: `/cards/${id}`,
        method: "GET",
      }),
      providesTags: ["Card"],
    }),
    updateCard: builder.mutation<
      ApiResponse<Card>,
      { id: number; data: EditCardFormData }
    >({
      query: ({ id, data }) => ({
        url: `/cards/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetCardsPaginatedQuery,
  useGetCardByIdQuery,
  useUpdateCardMutation,
} = cardApi;
