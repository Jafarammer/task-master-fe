import { createSlice } from "@reduxjs/toolkit";
import type { IProfileState } from "../profile";
import {
  fetchProfile,
  updateProfile,
  updateProfilePicture,
} from "./profileThunk";

const initialState: IProfileState = {
  profile: null,
  loading: false,
  updateProfileLoading: false,
  updatePictureLoading: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.loading = false;
      state.updateProfileLoading = false;
      state.updatePictureLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.data ?? null;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      })
      .addCase(updateProfile.pending, (state) => {
        ((state.updateProfileLoading = true), (state.error = null));
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.updateProfileLoading = false;
        state.profile = action.payload.data ?? null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.updateProfileLoading = false;
        state.error = action.payload ?? "Something went wrong";
      })
      .addCase(updateProfilePicture.pending, (state) => {
        state.updatePictureLoading = true;
        state.error = null;
      })
      .addCase(updateProfilePicture.fulfilled, (state, action) => {
        state.updatePictureLoading = false;
        state.profile = action.payload.data ?? null;
      })
      .addCase(updateProfilePicture.rejected, (state, action) => {
        state.updatePictureLoading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;
