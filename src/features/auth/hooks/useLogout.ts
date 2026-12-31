import { useNavigate } from "react-router-dom";
import { persistor } from "../../../app/store";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";
import { removeAccessToken } from "@/shared/utils/token";
import { useAppDispatch } from "@/app/hooks";
import { logoutApi } from "../api/authApi";
import { clearProfile } from "@/features/profile";

const useLogout = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const notify = useSnackbarAlert();

  const onLogout = async (): Promise<void> => {
    try {
      const response = await logoutApi();
      notify(response.message, "success");
    } catch (error) {
      console.error(error);
      notify("Failed to logout!", "error");
    } finally {
      removeAccessToken();
      dispatch(clearProfile());
      await persistor.purge();
      navigate("/login", {
        replace: true,
      });
    }
  };

  return {
    onLogout,
  };
};

export default useLogout;
