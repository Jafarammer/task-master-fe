export interface ILoginPayload {
  email: string;
  password: string;
}

export interface ILoginResponse {
  accessToken: string;
}

export interface IRegisterPayload extends ILoginPayload {
  fullName: string;
  confirmPassword: string;
}

export interface IForgotPasswordPayload {
  email: string;
}

export interface IResetPasswordPayload {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IAuthResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export type TShowPassword = {
  password: boolean;
  confirmPassword: boolean;
};
