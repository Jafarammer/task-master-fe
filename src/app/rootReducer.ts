import { combineReducers } from "@reduxjs/toolkit";
import snackbarReducer from "../shared/store/snackbar/snackbarSlice";
import profileReducer from "../features/profile/store/profileSlice";
import myTaskReducer from "../features/myTask/myTaskSlice";
import trashReducer from "../features/trash/trashSlice";
const rootReducer = combineReducers({
  snackbar: snackbarReducer,
  profile: profileReducer,
  myTasks: myTaskReducer,
  trash: trashReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
