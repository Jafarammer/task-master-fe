import { Snackbar, Alert, IconButton } from "@mui/material";
import { Cancel } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { hideSnackbar } from "@/shared/store/snackbar/snackbarSlice";
import styleSX from "./style";

const SnackbarAlert = () => {
  const dispatch = useAppDispatch();
  const { open, message, color } = useAppSelector((state) => state.snackbar);
  return (
    <Snackbar
      open={open}
      autoHideDuration={1000}
      onClose={() => dispatch(hideSnackbar())}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert
        severity={color}
        variant="filled"
        sx={styleSX()}
        action={
          <IconButton size="small" onClick={() => dispatch(hideSnackbar())}>
            <Cancel fontSize="small" />
          </IconButton>
        }
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default SnackbarAlert;
