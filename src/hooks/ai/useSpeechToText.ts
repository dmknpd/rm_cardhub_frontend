import { useState } from "react";
import {
  useLazyGetUploadSpeechLinkQuery,
  useSpeechToTextMutation,
} from "../../services/api/ai/ai.api";
import type { ApiError } from "../../types/ApiResponse.type";

export function useSpeechToText() {
  const [getUploadLink] = useLazyGetUploadSpeechLinkQuery();

  const [speechToTextMutation] = useSpeechToTextMutation();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function uploadSpeech(audio: File): Promise<string> {
    const uploadResponse = await getUploadLink().unwrap();

    if (!uploadResponse) {
      throw new Error("Failed to upload audio to S3");
    }

    const { uploadUrl, s3Uri } = uploadResponse.data!;

    const response = await fetch(uploadUrl, {
      method: "PUT",
      body: audio,
      headers: {
        "Content-Type": "audio/wav",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to upload audio to S3");
    }

    return s3Uri;
  }

  async function speechToText(audio: File) {
    setLoading(true);
    setError(null);
    try {
      const s3Uri = await uploadSpeech(audio);

      const response = await speechToTextMutation(s3Uri).unwrap();

      return response.data?.map((t) => t.transcript);
    } catch (error) {
      if (typeof error === "object" && error !== null && "data" in error) {
        const serverData = (error as { data: ApiError }).data;

        if (serverData.message) {
          setError(serverData.message);
        } else {
          throw error;
        }
      }
    } finally {
      setLoading(false);
    }
  }

  return {
    speechToText,
    loading,
    error,
  };
}
