import { useState, type MouseEventHandler } from "react";
import uesResetPassword from "../hooks/useResetPassword";
import FormResetPassword from "../components/FormResetPassword";
import type { TShowPassword } from "../auth";
import { Box, Typography, Container } from "@mui/material";
import { containerSx, fontTitleSX, fontBodySX } from "../styles";

const ResetPassword = () => {
  const resetPassword = uesResetPassword();
  const [showPassword, setShowPassword] = useState<TShowPassword>({
    password: false,
    confirmPassword: false,
  });
  const onTogglePassword = (field: keyof TShowPassword) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  const onMousePassword: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault();
  };
  return (
    <Box component={"div"} sx={containerSx()}>
      <Typography sx={fontTitleSX()}>Reset Password?</Typography>
      <Typography sx={fontBodySX()} color="textDisabled" mb={2}>
        Please enter your new password below
      </Typography>
      <Container maxWidth="xs">
        <FormResetPassword
          formik={resetPassword.formik}
          loading={resetPassword.loading}
          showPassword={showPassword}
          onTogglePassword={onTogglePassword}
          onMousePassword={onMousePassword}
        />
      </Container>
    </Box>
  );
};

export default ResetPassword;
