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

let refreshPromise: Promise<void> | null = null;

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  const isAuthRequest =
    url.includes("/auth/login") || url.includes("/auth/refresh");

  if (result.error && result.error.status === 401 && !isAuthRequest) {
    if (!refreshPromise) {
      refreshPromise = (async () => {
        try {
          const refreshResult = (await baseQuery(
            { method: "POST", url: "/auth/refresh" },
            api,
            extraOptions
          )) as { data: ApiResponse<{ accessToken: string }> };
          if (refreshResult.data.data) {
            api.dispatch(setAccessToken(refreshResult.data.data.accessToken));
          } else {
            api.dispatch(clearAuth());
          }
        } finally {
          refreshPromise = null;
        }
      })();
    }

    await refreshPromise;

    const state = api.getState() as RootState;
    if (state.auth.accessToken) {
      result = await baseQuery(args, api, extraOptions);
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
    "Balance",
    "Card",
    "Location",
    "Episode",
    "UserCard",
    "CardSet",
    "AuctionList",
    "Auction",
    "Chat",
    "Payment",
    "Transaction",
    "Notification",
    "SearchMessages",
    "Ai",
  ],
  endpoints: () => ({}),
});
