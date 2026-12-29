import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik, type FormikProps } from "formik";
import type { IRegisterPayload } from "../auth";
import { registerApi } from "../api/authApi";
import { registerSchema } from "../schemas";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";
import handleApiError from "@/shared/lib/errorHandler";

const useRegister = () => {
  // router
  const navigate = useNavigate();
  // shared hooks
  const notify = useSnackbarAlert();
  //   useState
  const [loading, setLoading] = useState<boolean>(false);
  // formik
  const formik: FormikProps<IRegisterPayload> = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerSchema,
    onSubmit: async (values): Promise<void> => {
      try {
        setLoading(true);
        const payload: IRegisterPayload = {
          fullName: values.fullName,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
        };

        const response = await registerApi(payload);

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
    loading,
    formik,
  };
};

export default useRegister;
