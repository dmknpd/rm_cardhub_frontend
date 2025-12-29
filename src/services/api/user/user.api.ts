import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { EditUserFormData } from "../../validation/user/edit-user.schema";
import type { User } from "../../../types/user/user.type";
import type { SetUserRatingFormData } from "../../validation/user/set-user-rating,schema";
import type { SetUserRoleFormData } from "../../validation/user/set-user-role.schema";
import type { GetPaginatedParams } from "../../../types/pagination.type";
import type { EditPasswordFormData } from "../../validation/user/edit-password.schema";

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsersPaginated: builder.query<
      ApiResponseWithPagination<User[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search, sortBy, sortDir }) => ({
        url: "/users",
        method: "GET",
        params: { page, limit, search, sortBy, sortDir },
      }),
      providesTags: ["User"],
    }),
    getUser: builder.query<ApiResponse<User>, number>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    updateUser: builder.mutation<
      ApiResponse<User>,
      { id: number; data: EditUserFormData }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    // Password
    updateUserPassword: builder.mutation<
      ApiResponse<User>,
      { id: number; data: EditPasswordFormData }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/password`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    // Rating
    setUserRating: builder.mutation<
      ApiResponse<User>,
      { id: number; data: SetUserRatingFormData }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/rating`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    // Role
    setUserRole: builder.mutation<
      ApiResponse<User>,
      { id: number; data: SetUserRoleFormData }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}/role`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    // Balance
    getBalance: builder.query<ApiResponse<{ balance: number }>, void>({
      query: () => ({
        url: "/users/me/balance",
        method: "GET",
      }),
      providesTags: ["Balance"],
    }),
  }),
});

export const {
  useGetUsersPaginatedQuery,
  useGetUserQuery,
  useUpdateUserMutation,
  useUpdateUserPasswordMutation,
  useSetUserRatingMutation,
  useSetUserRoleMutation,
  useGetBalanceQuery,
} = userApi;
