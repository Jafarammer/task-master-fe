import type { RootState } from "@/app/rootReducer";

const profileSelector = {
  selectProfile: (state: RootState) => state.profile.profile,
  selectProfileLoading: (state: RootState) => state.profile.loading,
  selectUpdateProfileLoading: (state: RootState) =>
    state.profile.updateProfileLoading,
  selectUpdatePictureLoading: (state: RootState) =>
    state.profile.updatePictureLoading,
  selectProfileError: (state: RootState) => state.profile.error,
};

export default profileSelector;
