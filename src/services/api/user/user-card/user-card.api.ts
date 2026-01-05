import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../../types/ApiResponse.type";
import type { GetPaginatedParams } from "../../../../types/pagination.type";
import type { User } from "../../../../types/user/user.type";
import type {
  UserCard,
  UserCardsStats,
} from "../../../../types/user/user-card/user-card.type";
import { baseApi } from "../../api";
import type { AddUserCardFormData } from "../../../validation/user/user-card/add-user-card.schema";

const userCardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserCardsPaginated: builder.query<
      ApiResponseWithPagination<{ userCards: UserCard[]; user: User }>,
      { id: number; data: GetPaginatedParams }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/cards`,
        method: "GET",
        params: {
          page: data.page,
          limit: data.limit,
          search: data.search,
          sortBy: data.sortBy,
          sortDir: data.sortDir,
          filters: data.filters ? JSON.stringify(data.filters) : undefined,
        },
      }),
      providesTags: ["UserCard"],
    }),
    getUserCardsStats: builder.query<ApiResponse<UserCardsStats>, number>({
      query: (id) => ({
        url: `/users/${id}/cards/stats`,
        method: "GET",
      }),
      providesTags: ["UserCard"],
    }),
    addUserCard: builder.mutation<
      ApiResponse<UserCard>,
      { id: number; data: AddUserCardFormData }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/cards/${data.cardId}`,
        method: "POST",
      }),
      invalidatesTags: ["UserCard"],
    }),
    deleteUserCard: builder.mutation<
      ApiResponse<UserCard>,
      { id: number; userCardId: number }
    >({
      query: ({ id, userCardId }) => ({
        url: `/users/${id}/cards/${userCardId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["UserCard"],
    }),
  }),
});

export const {
  useGetUserCardsPaginatedQuery,
  useGetUserCardsStatsQuery,
  useAddUserCardMutation,
  useDeleteUserCardMutation,
} = userCardApi;
