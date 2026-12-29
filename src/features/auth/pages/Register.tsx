import { useState, type MouseEventHandler } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Container, Box, Typography, Link } from "@mui/material";
import { containerSx, fontBodySX, fontTitleSX } from "../styles";
import useRegister from "../hooks/useRegister";
import FormRegister from "../components/FormRegister";
import type { TShowPassword } from "../auth";

const Register = () => {
  // hooks
  const register = useRegister();
  // useState
  const [showPassword, setShowPassword] = useState<TShowPassword>({
    password: false,
    confirmPassword: false,
  });
  // function event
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
      <Typography sx={fontTitleSX()}>Create your account</Typography>
      <Typography sx={fontBodySX()} color="textDisabled" mb={2}>
        Already have an account?{" "}
        <Link
          component={RouterLink}
          to="/login"
          underline="none"
          color="#08CB00"
          fontWeight={500}
        >
          Sign in
        </Link>
      </Typography>
      <Container maxWidth="xs">
        <FormRegister
          formik={register.formik}
          loading={register.loading}
          showPassword={showPassword}
          onTogglePassword={onTogglePassword}
          onMousePassword={onMousePassword}
        />
      </Container>
    </Box>
  );
};

export default Register;
