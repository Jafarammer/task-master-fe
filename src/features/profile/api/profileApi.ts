import api from "@/app/api";
import type {
  IProfileResponse,
  IUpdateSecurityResponse,
  IUpdateSecurityPayload,
  IProfileData,
  IUpdateProfilePayload,
} from "../profile";
import PROFILE_ENDPOINTS from "./profileEndpoints";

export const getProfileApi = async (): Promise<
  IProfileResponse<IProfileData>
> => {
  const res = await api.get<IProfileResponse<IProfileData>>(
    PROFILE_ENDPOINTS.GET,
  );

  return res.data;
};

export const updateProfileApi = async (
  payload: IUpdateProfilePayload,
): Promise<IProfileResponse<IProfileData>> => {
  const res = await api.patch<IProfileResponse<IProfileData>>(
    PROFILE_ENDPOINTS.UPDATE_PROFILE,
    payload,
  );
  return res.data;
};

export const updateProfilePictureApi = async (
  payload: FormData,
): Promise<IProfileResponse<IProfileData>> => {
  const res = await api.patch<IProfileResponse<IProfileData>>(
    PROFILE_ENDPOINTS.UPDATE_PICTURE,
    payload,
  );

  return res.data;
};

export const updateSecurityApi = async (
  payload: IUpdateSecurityPayload,
): Promise<IProfileResponse<IUpdateSecurityResponse>> => {
  const res = await api.patch<IProfileResponse<IUpdateSecurityResponse>>(
    PROFILE_ENDPOINTS.UPDATE_SECURITY,
    payload,
  );

  return res.data;
};
