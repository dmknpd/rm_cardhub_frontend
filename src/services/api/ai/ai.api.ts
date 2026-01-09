import { baseApi } from "../api";
import type { ApiResponse } from "../../../types/ApiResponse.type";
import type { S3LinkData } from "../../../types/ai/ai.type";

const aiApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUploadSpeechLink: builder.query<ApiResponse<S3LinkData>, void>({
      query: () => ({
        url: "ai/upload/speech",
        method: "GET",
      }),
      providesTags: ["Ai"],
    }),
    speechToText: builder.mutation<
      ApiResponse<{ transcript: string }[]>,
      string
    >({
      query: (s3Uri) => ({
        url: "ai/speech-to-text",
        method: "POST",
        body: { s3Uri },
      }),
      invalidatesTags: ["Ai"],
    }),
  }),
});

export const { useLazyGetUploadSpeechLinkQuery, useSpeechToTextMutation } =
  aiApi;
