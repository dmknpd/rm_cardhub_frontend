import type { ApiResponseWithPagination } from "../../../../types/ApiResponse.type";
import type { GetPaginatedParams } from "../../../../types/pagination.type";
import type { User } from "../../../../types/user/user.type";
import type { UserCard } from "../../../../types/user/user_card/user-card.type";
import { baseApi } from "../../api";

const userCardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserCardsPaginated: builder.query<
      ApiResponseWithPagination<{ userCards: UserCard[]; user: User }>,
      { id: number; data: GetPaginatedParams }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/cards`,
        method: "GET",
        params: { page: data.page, limit: data.limit },
      }),
      providesTags: ["UserCard"],
    }),
  }),
});

export const { useGetUserCardsPaginatedQuery } = userCardApi;
