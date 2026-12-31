import { createAsyncThunk } from "@reduxjs/toolkit";
import { getProfileApi } from "../api/profileApi";
import type { IProfileData, IProfileResponse } from "../profile";
import handleApiError from "@/shared/lib/errorHandler";

export const fetchProfile = createAsyncThunk<
  IProfileResponse<IProfileData>,
  void,
  { rejectValue: string }
>("profile/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    return await getProfileApi();
  } catch (error) {
    const apiError = handleApiError(error);

    return rejectWithValue(
      error instanceof Error ? apiError?.message : "Failed to fetch profile",
    );
  }
});
