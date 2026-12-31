import { useRef } from "react";
import { useAppSelector, useAppDispatch } from "@/app/hooks";
import profileSelector from "../store/profileSelector";
import { updateProfile, updateProfilePicture } from "../store/profileThunk";
import { useFormik } from "formik";
import type { IUpdateProfilePayload } from "../profile";
import { updateProfileSchema } from "../schemas";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";

const useUpdateProfile = () => {
  // redux
  const dispatch = useAppDispatch();
  const profile = useAppSelector(profileSelector.selectProfile);
  const profileLoading = useAppSelector(
    profileSelector.selectUpdateProfileLoading,
  );
  const pictureLoading = useAppSelector(
    profileSelector.selectUpdatePictureLoading,
  );
  //   shared hooks
  const notify = useSnackbarAlert();
  // reff
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  // function
  const onUpdatePicture = async (file: File) => {
    const formData = new FormData();
    formData.append("profilePicture", file);

    try {
      const response = await dispatch(updateProfilePicture(formData)).unwrap();
      notify(response.message, "success");
    } catch (error) {
      notify(
        typeof error === "string" ? error : "Failed to update profile picture",
        "error",
      );
    }
  };
  //   formik
  const formik = useFormik<IUpdateProfilePayload>({
    enableReinitialize: true,
    initialValues: {
      fullName: profile?.fullName ?? "",
      email: profile?.email ?? "",
    },
    validationSchema: updateProfileSchema,
    onSubmit: async (values): Promise<void> => {
      const payload: IUpdateProfilePayload = {};
      if (values.fullName !== formik.initialValues.fullName) {
        payload.fullName = values.fullName;
      }

      if (values.email !== formik.initialValues.email) {
        payload.email = values.email;
      }

      if (Object.keys(payload).length === 0) return;

      try {
        const response = await dispatch(updateProfile(payload)).unwrap();
        notify(response.message, "success");
      } catch (error) {
        notify(
          typeof error === "string" ? error : "Failed to update profile",
          "error",
        );
      }
    },
  });

  return {
    formik,
    profileLoading,
    pictureLoading,
    onUpdatePicture,
    fileInputRef,
  };
};

export default useUpdateProfile;
