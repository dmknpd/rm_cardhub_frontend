import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../../types/ApiResponse.type";
import type { Episode, Location } from "../../../../types/card/card.type";
import type { CreateEpisodeFormData } from "../../../validation/card/episode/create-episode.schema";
import type { EditEpisodeFormData } from "../../../validation/card/episode/edit-episode.schema";
import { baseApi } from "../../api";
import type { GetPaginatedParams } from "../card.api";

const episodeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEpisodesPaginated: builder.query<
      ApiResponseWithPagination<Location[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20 }) => ({
        url: "/episodes",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["Episode"],
    }),
    createEpisode: builder.mutation<
      ApiResponse<Episode>,
      CreateEpisodeFormData
    >({
      query: (data) => ({
        url: "/episodes",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Episode"],
    }),
    updateEpisode: builder.mutation<
      ApiResponse<Episode>,
      { id: number; data: EditEpisodeFormData }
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
