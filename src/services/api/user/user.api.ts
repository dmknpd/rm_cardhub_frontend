import { baseApi } from "../api";
import type { ApiResponse } from "../../../types/ApiResponse.type";
import type { EditUserFormData } from "../../validation/user/edit-user.schema";
import type { User } from "../../../types/user/user.type";
import type { SetUserRatingFormData } from "../../validation/user/set-user-rating,schema";
import type { SetUserRoleFormData } from "../../validation/user/set-user-role.schema";

const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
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
  useGetUserQuery,
  useUpdateUserMutation,
  useSetUserRatingMutation,
  useSetUserRoleMutation,
  useGetBalanceQuery,
} = userApi;
