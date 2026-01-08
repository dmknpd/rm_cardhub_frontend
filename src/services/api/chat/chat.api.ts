import { baseApi } from "../api";
import type {
  ApiResponse,
  ApiResponseWithPagination,
} from "../../../types/ApiResponse.type";
import type { Chat, Message } from "../../../types/chat/chat.type";
import type { ChatFormData } from "../../validation/chat/chat.schema";

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUserChats: builder.query<ApiResponse<Chat[]>, string | undefined>({
      query: (search?: string) => ({
        url: "/chats",
        method: "GET",
        params: { search },
      }),
      providesTags: ["Chat"],
    }),
    createChat: builder.mutation<ApiResponse<Chat>, ChatFormData>({
      query: (data) => ({
        url: "/chats",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Chat"],
    }),
    deleteChat: builder.mutation<ApiResponse<Chat>, number>({
      query: (id) => ({
        url: `/chats/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Chat"],
    }),
    getSearchMessages: builder.query<
      ApiResponseWithPagination<Message[]>,
      { id: number; search: string }
    >({
      query: ({ id, search }) => ({
        url: `/chats/${id}/messages`,
        method: "GET",
        params: { search },
      }),
      providesTags: ["SearchMessages"],
    }),
  }),
});

export const {
  useGetAllUserChatsQuery,
  useCreateChatMutation,
  useDeleteChatMutation,
  useGetSearchMessagesQuery,
} = chatApi;
