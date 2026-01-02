import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { Notification } from "../../../types/notifications/notification.type";
import type { GetPaginatedParams } from "../../../types/pagination.type";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUserNotifications: builder.query<
      ApiResponseWithPagination<Notification[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 10 }) => ({
        url: "/notifications",
        method: "GET",
        params: { page, limit },
      }),
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 1) {
          return newItems;
        }

        if (newItems.data && currentCache.data) {
          currentCache.data.push(...newItems.data);
        }

        currentCache.pagination = newItems.pagination;
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg;
      },
      providesTags: ["Notification"],
    }),
    markAsRead: builder.mutation<ApiResponse<void>, number>({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
    markAllAsRead: builder.mutation<ApiResponse<void>, void>({
      query: () => ({
        url: `/notifications/read-all`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetAllUserNotificationsQuery,
  useMarkAsReadMutation,
  useMarkAllAsReadMutation,
} = notificationApi;
