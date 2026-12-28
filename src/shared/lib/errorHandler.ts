import axios from "axios";
import type { IApiError } from "../types/errors";

const handleApiError = (error: unknown): IApiError => {
  if (axios.isAxiosError<IApiError>(error)) {
    const apiError = error.response?.data;

    if (apiError?.code) {
      return apiError;
    }
  }

  return {
    success: false,
    message: "Something went wrong. Please try again.",
    code: "UNKNOWN_ERROR",
  };
};

export default handleApiError;
