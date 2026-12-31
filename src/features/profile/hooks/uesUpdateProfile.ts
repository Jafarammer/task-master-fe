import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/app/hooks";
import profileSelector from "../store/profileSelector";
import { fetchProfile } from "../store/profileThunk";

const useUpdateProfile = () => {
  // redux
  const dispatch = useAppDispatch();
  const profile = useAppSelector(profileSelector.selectProfile);
  const loading = useAppSelector(profileSelector.selectProfileLoading);
  const error = useAppSelector(profileSelector.selectProfileError);

  //   useEffect
  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  return {
    profile,
    loading,
    error,
  };
};

export default useUpdateProfile;
