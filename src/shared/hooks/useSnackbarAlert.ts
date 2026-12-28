import { useAppDispatch } from "@/app/hooks";
import { showSnackbar, type TSnackbar } from "../store/snackbar/snackbarSlice";

type useSnackbarAlertReturn = (
  message: string,
  color?: TSnackbar["color"],
) => void;

const useSnackbarAlert = (): useSnackbarAlertReturn => {
  const dispatch = useAppDispatch();

  return (message: string, color?: TSnackbar["color"]) => {
    dispatch(showSnackbar({ message, color }));
  };
};

export default useSnackbarAlert;
