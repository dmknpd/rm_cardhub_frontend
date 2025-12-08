import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { BACKEND_HOST } from "../../config/config";
import type { RootState } from "../../store/store";
import { clearAuth, setAccessToken } from "../../store/auth/auth.slice";
import type { ApiResponse } from "../../types/ApiResponse.type";

const baseQuery = fetchBaseQuery({
  baseUrl: BACKEND_HOST,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshResult = (await baseQuery(
      { method: "POST", url: "/auth/refresh" },
      api,
      extraOptions
    )) as ApiResponse<{ accessToken: string }>;

    if (refreshResult.data) {
      api.dispatch(setAccessToken(refreshResult.data.accessToken));

      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(clearAuth());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Auth",
    "User",
    "Card",
    "Location",
    "Episode",
    "UserCard",
    "CardSet",
  ],
  endpoints: () => ({}),
});
