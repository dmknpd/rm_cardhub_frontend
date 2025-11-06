import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import type { ApiError } from "../types/ApiResponse.type";

export function handleApiFormError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>
) {
  if (typeof error === "object" && error !== null && "data" in error) {
    const serverData = (error as { data: ApiError }).data;

    if (serverData.errors) {
      Object.entries(serverData.errors).forEach(([field, messages]) => {
        setError(field as Path<T>, {
          type: "server",
          message: messages[0],
        });
      });
      return;
    }

    if (serverData.message) {
      setError("root", {
        type: "server",
        message: serverData.message,
      });
      return;
    }
  } else {
    console.error("Unexpected error:", error);
  }
}
