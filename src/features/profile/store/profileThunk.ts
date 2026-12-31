import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getProfileApi,
  updateProfileApi,
  updateProfilePictureApi,
} from "../api/profileApi";
import type {
  IProfileData,
  IProfileResponse,
  IUpdateProfilePayload,
} from "../profile";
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

export const updateProfile = createAsyncThunk<
  IProfileResponse<IProfileData>,
  IUpdateProfilePayload,
  { rejectValue: string }
>("profile/updateProfile", async (payload, { rejectWithValue }) => {
  try {
    return await updateProfileApi(payload);
  } catch (error) {
    const apiError = handleApiError(error);
    return rejectWithValue(apiError?.message || "Failed to update profile");
  }
});

export const updateProfilePicture = createAsyncThunk<
  IProfileResponse<IProfileData>,
  FormData,
  { rejectValue: string }
>("profile/updateProfilePicture", async (payload, { rejectWithValue }) => {
  try {
    return await updateProfilePictureApi(payload);
  } catch (error) {
    const apiError = handleApiError(error);
    return rejectWithValue(
      apiError?.message || "Failed to update profile picture",
    );
  }
});
