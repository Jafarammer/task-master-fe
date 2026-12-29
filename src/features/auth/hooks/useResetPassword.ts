import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useFormik, type FormikProps } from "formik";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";
import { resetPasswordApi } from "../api/authApi";
import type { IResetPasswordPayload } from "../auth";
import { resetPasswordSchema } from "../schemas";
import handleApiError from "@/shared/lib/errorHandler";

const uesResetPassword = () => {
  // router
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  //   shared hooks
  const notify = useSnackbarAlert();
  //   useState
  const [loading, setLoading] = useState<boolean>(false);
  //   formik
  const formik: FormikProps<IResetPasswordPayload> = useFormik({
    initialValues: {
      token: searchParams.get("token") ?? "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: resetPasswordSchema,
    onSubmit: async (values): Promise<void> => {
      try {
        setLoading(true);
        const payload: IResetPasswordPayload = {
          token: values.token,
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
        };
        const response = await resetPasswordApi(payload);
        notify(response.message, "success");
        navigate("/login");
      } catch (error) {
        const apiError = handleApiError(error);

        notify(
          apiError?.message || "Register failed. Please try again.",
          "error",
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return {
    formik,
    loading,
  };
};

export default uesResetPassword;
