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
  PriceHistory,
} from "../../../types/auctions/auction.type";
import type { AuctionFormData } from "../../validation/auction/auction.schema";
import type { BidFormData } from "../../validation/auction/bid/bid.schema";

const auctionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAuctionsPaginated: builder.query<
      ApiResponseWithPagination<Auction[]>,
      GetPaginatedParams
    >({
      query: ({ page = 1, limit = 20, search, sortBy, sortDir, filters }) => ({
        url: "/auctions",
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
      providesTags: ["AuctionList"],
    }),
    getAuctionById: builder.query<
      ApiResponse<{ auction: AuctionFullInfo; maxBid: Bid | null }>,
      number
    >({
      query: (id) => ({
        url: `/auctions/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Auction", id }],
    }),
    createAuction: builder.mutation<ApiResponse<Auction>, AuctionFormData>({
      query: (data) => ({
        url: "/auctions",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["AuctionList"],
    }),
    deleteAuction: builder.mutation<ApiResponse<Auction>, number>({
      query: (id) => ({
        url: `/auctions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AuctionList"],
    }),
    cancelAuction: builder.mutation<ApiResponse<Auction>, number>({
      query: (id) => ({
        url: `/auctions/${id}/cancel`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Auction", id },
        "AuctionList",
      ],
    }),

    getRandomActiveAuctions: builder.query<ApiResponse<Auction[]>, void>({
      query: () => ({
        url: "/auctions/random",
        method: "GET",
      }),
      providesTags: ["AuctionList"],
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
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Auction", id },
        "AuctionList",
        "Balance",
      ],
    }),
    // Price History
    getPriceHistory: builder.query<ApiResponse<PriceHistory[]>, number>({
      query: (id) => ({
        url: `/auctions/cards/${id}/price-history`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Auction", id }],
    }),
  }),
});

export const {
  useGetAuctionsPaginatedQuery,
  useGetAuctionByIdQuery,
  useCreateAuctionMutation,
  useDeleteAuctionMutation,
  useCancelAuctionMutation,
  useGetRandomActiveAuctionsQuery,
  useCreateBidMutation,
  useGetPriceHistoryQuery,
} = auctionApi;
