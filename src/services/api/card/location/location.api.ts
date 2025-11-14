import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../../types/ApiResponse.type";
import type { Location } from "../../../../types/card/card.type";
import type { CreateLocationFormData } from "../../../validation/card/location/create-location.schema";
import type { EditLocationFormData } from "../../../validation/card/location/edit-location.schema";
import { baseApi } from "../../api";
import type { GetPaginatedParams } from "../card.api";

const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLocationsPaginated: builder.query<
      ApiResponseWithPagination<Location[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20 }) => ({
        url: "/locations",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["Location"],
    }),
    getLocationById: builder.query<ApiResponse<Location>, number>({
      query: (id) => ({
        url: `/locations/${id}`,
        method: "GET",
      }),
      providesTags: ["Location"],
    }),
    createLocation: builder.mutation<
      ApiResponse<Location>,
      CreateLocationFormData
    >({
      query: (data) => ({
        url: "/locations",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Location"],
    }),
    updateLocation: builder.mutation<
      ApiResponse<Location>,
      { id: number; data: EditLocationFormData }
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
  useGetLocationByIdQuery,
  useCreateLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
} = locationApi;
