import { useState, type MouseEventHandler, type ChangeEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useUpdateSecurity from "../hooks/useUpdateSecurity";
import useUpdateProfile from "../hooks/uesUpdateProfile";
import useProfile from "../hooks/useProfile";
import {
  Box,
  Typography,
  Grid2,
  Divider,
  Stack,
  Button,
  IconButton,
  Card,
  CardContent,
  Avatar,
  CircularProgress,
} from "@mui/material";
import { ArrowBackIos } from "@mui/icons-material";
import {
  iconButtonSX,
  cardSX,
  cardContentSX,
  avatartSX,
  dividerLineSX,
  fontBodySX,
  fontLabelSx,
  fontTitleSX,
} from "../styles";
import { parseParams } from "@/shared/utils/parseParams";
import FormSecurity from "../components/FormSecurity";
import FormPersonalInformation from "../components/FormPersonalInformation";
import type { TShowPassword } from "../profile";

const Profile = () => {
  // router
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filterParams = parseParams(searchParams.get("filter"));
  // hooks
  const profile = useProfile();
  const updateProfile = useUpdateProfile();
  const updateScurity = useUpdateSecurity();
  // useState
  const [open, setOpen] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<TShowPassword>({
    currentPassword: false,
    confirmPassword: false,
    newPassword: false,
  });
  const [isUpdateProfile, setIsUpdateProfile] = useState<boolean>(false);
  // function event
  const openFormSecurity = (): void => {
    setOpen(!open);
  };
  const onTogglePassword = (field: keyof TShowPassword): void => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  const onMousePassword: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault();
  };
  const onChangeFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    updateProfile.onUpdatePicture(file);
  };

  return (
    <Box component={"div"}>
      <Typography fontWeight={"bold"} sx={fontTitleSX()}>
        <IconButton
          sx={iconButtonSX()}
          onClick={() => navigate(`/my-task?filter=${filterParams}`)}
        >
          <ArrowBackIos />
        </IconButton>
        Profile Settings
      </Typography>
      <Typography color="textDisabled" sx={fontBodySX()}>
        Manage your account details and preferences.
      </Typography>

      <Grid2 container spacing={2} mt={5}>
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Card variant="elevation" sx={cardSX()}>
            <CardContent sx={cardContentSX()}>
              {updateProfile.pictureLoading && <CircularProgress />}
              {!updateProfile.pictureLoading && (
                <Avatar sx={avatartSX()} src={profile.profile?.profilePicture}>
                  {!profile.profile?.profilePicture &&
                    profile.profile?.fullName.charAt(0).toUpperCase()}
                </Avatar>
              )}

              <input
                ref={updateProfile.fileInputRef}
                type="file"
                hidden
                accept="image/*"
                onChange={onChangeFile}
              />
              <Button
                disabled={updateProfile.pictureLoading}
                onClick={() => updateProfile.fileInputRef.current?.click()}
              >
                Edit
              </Button>
              <Typography sx={fontBodySX()} fontWeight="bold">
                {profile.profile?.fullName}
              </Typography>
              <Typography sx={fontBodySX()} color="text.secondary">
                {profile.profile?.email}
              </Typography>
            </CardContent>
          </Card>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 8 }}>
          <Box component={"div"}>
            {/* update personal information */}
            <Typography mb={2} sx={fontLabelSx()} fontWeight={"bold"}>
              Personal Information
            </Typography>

            <Divider />
            <FormPersonalInformation
              formik={updateProfile.formik}
              loading={updateProfile.profileLoading}
              isUpdateProfile={isUpdateProfile}
              setIsUpdateProfile={setIsUpdateProfile}
            />

            {/* update security */}
            <Typography mb={2} sx={fontLabelSx()} fontWeight={"bold"}>
              Security
            </Typography>
            <Divider sx={dividerLineSX()} />
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              alignItems={"center"}
              spacing={3}
              mt={5}
              mb={3}
            >
              <Typography sx={fontBodySX()} color="textDisabled">
                Update your password for enhanced security.
              </Typography>
              <Button
                color="inherit"
                variant="contained"
                onClick={openFormSecurity}
              >
                Change Password
              </Button>
            </Stack>
            {open && (
              <FormSecurity
                formik={updateScurity.formik}
                openFormSecurity={openFormSecurity}
                loading={updateScurity.loading}
                onTogglePassword={onTogglePassword}
                onMousePassword={onMousePassword}
                showPassword={showPassword}
              />
            )}
          </Box>
        </Grid2>
      </Grid2>
    </Box>
  );
};

export default Profile;
