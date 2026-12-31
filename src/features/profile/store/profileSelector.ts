import type { RootState } from "@/app/rootReducer";

const profileSelector = {
  selectProfile: (state: RootState) => state.profile.profile,
  selectProfileLoading: (state: RootState) => state.profile.loading,
  selectProfileError: (state: RootState) => state.profile.error,
};

export default profileSelector;
