import { useState } from "react";
import { useFormik, type FormikProps } from "formik";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";
import handleApiError from "@/shared/lib/errorHandler";
import type { IUpdateSecurityPayload } from "../profile";
import { updateSecuritySchema } from "../schemas";
import { updateSecurityApi } from "../api/profileApi";
import { useLogout } from "@/features/auth";

const useUpdateSecurity = () => {
  const notify = useSnackbarAlert();
  const logout = useLogout();
  const [loading, setLoading] = useState<boolean>(false);
  const formik: FormikProps<IUpdateSecurityPayload> = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: updateSecuritySchema,
    onSubmit: async (values): Promise<void> => {
      try {
        setLoading(true);

        const payload: IUpdateSecurityPayload = {
          currentPassword: values.currentPassword,
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
        };

        const response = await updateSecurityApi(payload);

        notify(response.message, "success");

        await logout.onLogout();
      } catch (error) {
        const apiError = handleApiError(error);

        notify(
          apiError?.message || "Update security failed. Please try again.",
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

export default useUpdateSecurity;
