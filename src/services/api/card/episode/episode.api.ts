import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../../types/ApiResponse.type";
import type { Episode } from "../../../../types/card/card.type";
import type { EpisodeFormData } from "../../../validation/card/episode/episode.schema";
import { baseApi } from "../../api";
import type { GetPaginatedParams } from "../../../../types/pagination.type";

const episodeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEpisodesPaginated: builder.query<
      ApiResponseWithPagination<Episode[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search, sortBy, sortDir }) => ({
        url: "/episodes",
        method: "GET",
        params: { page, limit, search, sortBy, sortDir },
      }),
      providesTags: ["Episode"],
    }),
    createEpisode: builder.mutation<ApiResponse<Episode>, EpisodeFormData>({
      query: (data) => ({
        url: "/episodes",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Episode"],
    }),
    updateEpisode: builder.mutation<
      ApiResponse<Episode>,
      { id: number; data: EpisodeFormData }
    >({
      query: ({ id, data }) => ({
        url: `/episodes/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Episode"],
    }),
    deleteEpisode: builder.mutation<ApiResponse<Episode>, number>({
      query: (id) => ({
        url: `/episodes/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Episode"],
    }),
  }),
});

export const {
  useGetEpisodesPaginatedQuery,
  useCreateEpisodeMutation,
  useUpdateEpisodeMutation,
  useDeleteEpisodeMutation,
} = episodeApi;
