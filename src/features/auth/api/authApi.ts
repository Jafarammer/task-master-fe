import api from "@/app/api";
import type {
  ILoginPayload,
  IRegisterPayload,
  IAuthResponse,
  ILoginResponse,
  IForgotPasswordPayload,
  IResetPasswordPayload,
} from "../auth";
import AUTH_ENDPOINTS from "./authEndpoints";

export const loginApi = async (
  payload: ILoginPayload,
): Promise<IAuthResponse<ILoginResponse>> => {
  const res = await api.post<IAuthResponse<ILoginResponse>>(
    AUTH_ENDPOINTS.LOGIN,
    payload,
  );

  return res.data;
};

export const registerApi = async (
  payload: IRegisterPayload,
): Promise<IAuthResponse> => {
  const res = await api.post<IAuthResponse>(AUTH_ENDPOINTS.REGISTER, payload);

  return res.data;
};

export const forgotPasswordApi = async (
  payload: IForgotPasswordPayload,
): Promise<IAuthResponse> => {
  const res = await api.post<IAuthResponse>(
    AUTH_ENDPOINTS.FORGOT_PASSWORD,
    payload,
  );

  return res.data;
};

export const resetPasswordApi = async (
  payload: IResetPasswordPayload,
): Promise<IAuthResponse> => {
  const res = await api.post<IAuthResponse>(
    AUTH_ENDPOINTS.RESET_PASSWORD,
    payload,
  );

  return res.data;
};

export const logoutApi = async (): Promise<IAuthResponse> => {
  const res = await api.post<IAuthResponse>(AUTH_ENDPOINTS.LOGOUT);

  return res.data;
};
