export interface IUpdateProfilePayload {
  fullName?: string;
  email?: string;
}

export interface IUpdateSecurityPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IUpdateSecurityResponse {
  requireRelogin: boolean;
}

export interface IProfileResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export type TShowPassword = {
  currentPassword: boolean;
  newPassword: boolean;
  confirmPassword: boolean;
};

export interface IProfileData {
  id: string;
  fullName: string;
  email: string;
  profilePicture: string;
  profilePictureId: string;
}

export interface IProfileState {
  profile: IProfileData | null;
  loading: boolean;
  updateProfileLoading: boolean;
  updatePictureLoading: boolean;
  error: string | null;
}
