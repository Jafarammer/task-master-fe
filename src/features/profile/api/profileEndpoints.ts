const PROFILE_ENDPOINTS = {
  GET: "/profile",
  UPDATE_PROFILE: "/profile",
  UPDATE_PICTURE: "/profile/picture",
  UPDATE_SECURITY: "/auth/change-password",
} as const;

export default PROFILE_ENDPOINTS;
