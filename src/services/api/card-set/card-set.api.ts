import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { GetPaginatedParams } from "../../../types/pagination.type";
import type { CardSet } from "../../../types/card-set/card-set.type";
import type { CardSetFormData } from "../../validation/card-set/card-set.schema";
import type { User } from "../../../types/user/user.type";

const cardSetApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCardSetsPaginated: builder.query<
      ApiResponseWithPagination<CardSet[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search, sortBy, sortDir }) => ({
        url: "/card-sets",
        method: "GET",
        params: { page, limit, search, sortBy, sortDir },
      }),
      providesTags: ["CardSet"],
    }),
    getCompletedCardSetsByUser: builder.query<
      ApiResponseWithPagination<{ cardSets: CardSet[]; user: User }>,
      { id: number; data: GetPaginatedParams }
    >({
      query: ({ id, data }) => ({
        url: `/card-sets/user/${id}/completed`,
        method: "GET",
        params: {
          page: data.page,
          limit: data.limit,
          search: data.search,
          sortBy: data.sortBy,
          sortDir: data.sortDir,
        },
      }),
      providesTags: ["CardSet"],
    }),
    getCardSetById: builder.query<ApiResponse<CardSet>, number>({
      query: (id) => ({
        url: `/card-sets/${id}/cards`,
        method: "GET",
      }),
      providesTags: ["CardSet"],
    }),
    createCardSet: builder.mutation<ApiResponse<CardSet>, CardSetFormData>({
      query: (data) => ({
        url: "/card-sets",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["CardSet"],
    }),
    updateCardSet: builder.mutation<
      ApiResponse<CardSet>,
      { id: number; data: CardSetFormData }
    >({
      query: ({ id, data }) => ({
        url: `/card-sets/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["CardSet"],
    }),
    deleteCardSet: builder.mutation<ApiResponse<CardSet>, number>({
      query: (id) => ({
        url: `/card-sets/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["CardSet"],
    }),
  }),
});

export const {
  useGetCardSetsPaginatedQuery,
  useGetCompletedCardSetsByUserQuery,
  useGetCardSetByIdQuery,
  useCreateCardSetMutation,
  useUpdateCardSetMutation,
  useDeleteCardSetMutation,
} = cardSetApi;
