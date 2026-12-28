import { useState } from "react";
import { useFormik, type FormikProps } from "formik";
import { useNavigate } from "react-router-dom";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";
import type { ILoginPayload } from "../auth";
import { setAccessToken } from "@/shared/utils/token";
import handleApiError from "@/shared/lib/errorHandler";
import { loginApi } from "../api/authApi";
import { loginSchema } from "../schemas";

const useLogin = () => {
  // router
  const navigate = useNavigate();
  // shared hooks
  const notify = useSnackbarAlert();
  // useState
  const [loading, setLoading] = useState<boolean>(false);
  // formik
  const formik: FormikProps<ILoginPayload> = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: async (values): Promise<void> => {
      try {
        setLoading(true);

        const response = await loginApi({
          email: values.email,
          password: values.password,
        });

        const accessToken = response.data?.accessToken;
        if (!accessToken) {
          throw new Error("Access token not found");
        }

        setAccessToken(accessToken);

        notify(response.message, "success");
        navigate("/my-task");
      } catch (error) {
        const apiError = handleApiError(error);

        notify(apiError?.message || "Login failed. Please try again.", "error");
      } finally {
        setLoading(false);
      }
    },
  });

  return {
    loading,
    formik,
  };
};

export default useLogin;
