import { Routes, Route, Navigate } from "react-router-dom";
import SnackbarAlert from "./shared/components/feedback/snackbar/SnackbarAlert";
// layout
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
// protected Routes
import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
// page
import Login from "./pages/login";
import Register from "./pages/register";
import ForgotPassword from "./pages/forgotPassword";
import ResetPassword from "./pages/resetPassword";
import MyTask from "./pages/myTask";
import Task from "./pages/task";
import DetailTask from "./pages/detailTask";
import Profile from "./pages/profile";
import Trash from "./pages/trash";
import NotFound from "./pages/notFound";
// hooks

function App() {
  return (
    <>
      <SnackbarAlert />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        {/* Auth layout */}
        <Route
          element={
            <GuestRoute>
              <AuthLayout />
            </GuestRoute>
          }
        >
          <Route index path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Route>
        {/* Main layout */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/my-task" element={<MyTask />} />
          <Route path="/task/create" element={<Task />} />
          <Route path="/task/update/:id" element={<Task />} />
          <Route path="/task/detail/:id" element={<DetailTask />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/trash" element={<Trash />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
