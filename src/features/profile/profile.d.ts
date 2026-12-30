export interface IUpdateProfilePayload {
  fullName: string;
  email: string;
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
