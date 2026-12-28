import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type TSnackbar = {
  open: boolean;
  color: "success" | "error" | "info" | "warning";
  message: string;
};

const initialState: TSnackbar = {
  open: false,
  color: "success",
  message: "",
};

const snackbarSlice = createSlice({
  name: "snackbar",
  initialState,
  reducers: {
    showSnackbar: (
      state,
      action: PayloadAction<{
        message: string;
        color?: TSnackbar["color"];
      }>,
    ) => {
      state.open = true;
      state.message = action.payload.message;
      state.color = action.payload.color || "success";
    },
    hideSnackbar: (state) => {
      state.open = false;
      state.message = "";
    },
  },
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;
export default snackbarSlice.reducer;
