import { baseApi } from "../api";
import type { ApiResponse } from "../../../types/ApiResponse.type";
import type { LoginFormData } from "../../validation/auth/login.schema";
import type { RegisterFormData } from "../../validation/auth/register.schema";

interface AuthResponse {
  accessToken: string;
}

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    loginUser: builder.mutation<ApiResponse<AuthResponse>, LoginFormData>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Auth"],
    }),

    registerUser: builder.mutation<ApiResponse<void>, RegisterFormData>({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: ["Auth"],
    }),

    confirmEmail: builder.query<ApiResponse<void>, string>({
      query: (token) => ({
        url: `/auth/confirm`,
        method: "GET",
        params: { token },
      }),
      providesTags: ["Auth"],
    }),

    refreshToken: builder.mutation<ApiResponse<AuthResponse>, void>({
      query: () => ({
        url: "/auth/refresh",
        method: "POST",
      }),
    }),

    logoutUser: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),

    logoutAll: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout-all",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useConfirmEmailQuery,
  useLogoutUserMutation,
  useLogoutAllMutation,
  useRefreshTokenMutation,
} = authApi;
