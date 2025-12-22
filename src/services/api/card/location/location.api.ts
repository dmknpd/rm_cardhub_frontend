import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../../types/ApiResponse.type";
import type { Location } from "../../../../types/card/card.type";
import type { LocationFormData } from "../../../validation/card/location/location.schema";
import { baseApi } from "../../api";
import type { GetPaginatedParams } from "../../../../types/pagination.type";

const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLocationsPaginated: builder.query<
      ApiResponseWithPagination<Location[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search, sortBy, sortDir, filters }) => ({
        url: "/locations",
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
      providesTags: ["Location"],
    }),
    createLocation: builder.mutation<ApiResponse<Location>, LocationFormData>({
      query: (data) => ({
        url: "/locations",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Location"],
    }),
    updateLocation: builder.mutation<
      ApiResponse<Location>,
      { id: number; data: LocationFormData }
    >({
      query: ({ id, data }) => ({
        url: `/locations/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Location"],
    }),
    deleteLocation: builder.mutation<ApiResponse<Location>, number>({
      query: (id) => ({
        url: `/locations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Location"],
    }),
  }),
});

export const {
  useGetLocationsPaginatedQuery,
  useCreateLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
} = locationApi;
