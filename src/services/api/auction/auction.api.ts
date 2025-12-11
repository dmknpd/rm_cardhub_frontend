import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { GetPaginatedParams } from "../../../types/pagination.type";
import type {
  Auction,
  AuctionFullInfo,
  Bid,
} from "../../../types/auctions/auction.type";
import type { AuctionFormData } from "../../validation/auction/auction.schema";
import type { BidFormData } from "../../validation/auction/bid/bid.schema";

const auctionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAuctionsPaginated: builder.query<
      ApiResponseWithPagination<Auction[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search }) => ({
        url: "/auctions",
        method: "GET",
        params: { page, limit, search },
      }),
      providesTags: ["Auction"],
    }),
    getAuctionById: builder.query<
      ApiResponse<{ auction: AuctionFullInfo; maxBid: Bid | null }>,
      number
    >({
      query: (id) => ({
        url: `/auctions/${id}`,
        method: "GET",
      }),
      providesTags: ["Auction"],
    }),
    createAuction: builder.mutation<ApiResponse<Auction>, AuctionFormData>({
      query: (data) => ({
        url: "/auctions",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auction"],
    }),
    deleteAuction: builder.mutation<ApiResponse<Auction>, number>({
      query: (id) => ({
        url: `/auctions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auction"],
    }),

    // Bid
    createBid: builder.mutation<
      ApiResponse<Bid>,
      { id: number; data: BidFormData }
    >({
      query: ({ id, data }) => ({
        url: `auctions/${id}/bids`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auction"],
    }),
  }),
});

export const {
  useGetAuctionsPaginatedQuery,
  useGetAuctionByIdQuery,
  useCreateAuctionMutation,
  useDeleteAuctionMutation,
  useCreateBidMutation,
} = auctionApi;
