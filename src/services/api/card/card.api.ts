import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { Card, CardFullInfo } from "../../../types/card/card.type";
import type { CardFormData } from "../../validation/card/card.schema";
import type { GetPaginatedParams } from "../../../types/pagination.type";
import type { SetCardLocationFormData } from "../../validation/card/set-card-location.schema";
import type { SetCardEpisodesFormData } from "../../validation/card/set-card-episodes.schema";

const cardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCardsPaginated: builder.query<
      ApiResponseWithPagination<Card[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search, sortBy, sortDir, filters }) => ({
        url: "/cards",
        method: "GET",
        params: {
          page,
          limit,
          search,
          sortBy,
          sortDir,
          filters: filters ? JSON.stringify(filters) : undefined,
        },
      }),
      providesTags: ["Card"],
    }),
    getCardById: builder.query<ApiResponse<CardFullInfo>, number>({
      query: (id) => ({
        url: `/cards/${id}`,
        method: "GET",
      }),
      providesTags: ["Card"],
    }),
    createCard: builder.mutation<ApiResponse<Card>, CardFormData>({
      query: (data) => ({
        url: "/cards",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Card"],
    }),
    updateCard: builder.mutation<
      ApiResponse<Card>,
      { id: number; data: CardFormData }
    >({
      query: ({ id, data }) => ({
        url: `/cards/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Card"],
    }),
    deleteCard: builder.mutation<ApiResponse<Card>, number>({
      query: (id) => ({
        url: `/cards/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Card"],
    }),
    getRandomCards: builder.query<ApiResponse<Card[]>, void>({
      query: () => ({
        url: "/cards/random",
        method: "GET",
      }),
      providesTags: ["Card"],
    }),
    getNewestCards: builder.query<ApiResponse<Card[]>, void>({
      query: () => ({
        url: "/cards/newest",
        method: "GET",
      }),
      providesTags: ["Card"],
    }),
    // Tracked
    trackCard: builder.mutation<ApiResponse<Card>, number>({
      query: (id) => ({
        url: `/cards/${id}/tracked`,
        method: "PATCH",
      }),
      invalidatesTags: ["Card"],
    }),
    unTrackCard: builder.mutation<ApiResponse<Card>, number>({
      query: (id) => ({
        url: `/cards/${id}/tracked`,
        method: "DELETE",
      }),
      invalidatesTags: ["Card"],
    }),
    // Location
    setCardLocation: builder.mutation<
      ApiResponse<Card>,
      { id: number; data: SetCardLocationFormData }
    >({
      query: ({ id, data }) => ({
        url: `/cards/${id}/location`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Card"],
    }),
    // Episodes
    setCardEpisodes: builder.mutation<
      ApiResponse<Card>,
      { id: number; data: SetCardEpisodesFormData }
    >({
      query: ({ id, data }) => ({
        url: `/cards/${id}/episodes`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Card"],
    }),
  }),
});

export const {
  useGetCardsPaginatedQuery,
  useGetCardByIdQuery,
  useCreateCardMutation,
  useUpdateCardMutation,
  useDeleteCardMutation,
  useGetRandomCardsQuery,
  useGetNewestCardsQuery,
  useTrackCardMutation,
  useUnTrackCardMutation,
  useSetCardLocationMutation,
  useSetCardEpisodesMutation,
} = cardApi;
