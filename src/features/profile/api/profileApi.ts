import api from "@/app/api";
import type {
  IProfileResponse,
  IUpdateSecurityResponse,
  IUpdateSecurityPayload,
} from "../profile";
import PROFILE_ENDPOINTS from "./profileEndpoints";

export const updateSecurityApi = async (
  payload: IUpdateSecurityPayload,
): Promise<IProfileResponse<IUpdateSecurityResponse>> => {
  const res = await api.patch<IProfileResponse<IUpdateSecurityResponse>>(
    PROFILE_ENDPOINTS.UPDATE_SECURITY,
    payload,
  );

  return res.data;
};
