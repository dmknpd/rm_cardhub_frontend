import { baseApi } from "../api";
import type { ApiResponse } from "../../../types/ApiResponse.type";
import type { EditUserFormData } from "../../validation/user/edit-user.schema";
import type { User } from "../../../types/user/user.type";
import type { SetUserRatingFormData } from "../../validation/user/set-user-rating,schema";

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
  }),
});

export const {
  useGetUserQuery,
  useUpdateUserMutation,
  useSetUserRatingMutation,
} = userApi;
