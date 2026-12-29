import { useState } from "react";
import { useFormik, type FormikProps } from "formik";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";
import { forgotPasswordApi } from "../api/authApi";
import { forgotPasswordSchema } from "../schemas";
import type { IForgotPasswordPayload } from "../auth";
import handleApiError from "@/shared/lib/errorHandler";

const useForgotPassword = () => {
  // shared hooks
  const notify = useSnackbarAlert();
  //   useState
  const [loading, setLoading] = useState<boolean>(false);
  //   formik
  const formik: FormikProps<IForgotPasswordPayload> = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: forgotPasswordSchema,
    onSubmit: async (values): Promise<void> => {
      try {
        setLoading(false);
        const response = await forgotPasswordApi({ email: values.email });
        notify(response.message, "success");
        formik.resetForm();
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

export default useForgotPassword;
