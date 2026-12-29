import { useState, type MouseEventHandler, useEffect } from "react";
import useLogin from "../hooks/useLogin";
import FormLogin from "../components/FormLogin";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Container, Box, Typography, Link } from "@mui/material";
import { containerSx, fontTitleSX, fontBodySX } from "../styles";
import useSnackbarAlert from "@/shared/hooks/useSnackbarAlert";

const Login = () => {
  // router
  const location = useLocation();
  // hooks
  const login = useLogin();
  const notify = useSnackbarAlert();
  // useState
  const [showPassword, setShowPassword] = useState<boolean>(false);
  // function event
  const onShowPassword: MouseEventHandler<HTMLButtonElement> = () => {
    setShowPassword((prev) => !prev);
  };
  const onMouseDown: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault();
  };

  const onMouseUp: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault();
  };

  // useEffect
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const status = params.get("status");
    const message = params.get("message");
    if (status && message) {
      notify(decodeURIComponent(message), status as any);
    }
  }, []);

  return (
    <Box component={"div"} sx={containerSx()}>
      <Typography sx={fontTitleSX()}>Welcome back</Typography>
      <Typography sx={fontBodySX()} color="textDisabled" mb={2}>
        Don’t have an account?{" "}
        <Link
          component={RouterLink}
          to="/register"
          underline="none"
          color="#08CB00"
          fontWeight={500}
        >
          Sign up
        </Link>
      </Typography>

      <Container maxWidth="xs">
        <FormLogin
          formik={login.formik}
          showPassword={showPassword}
          loading={login.loading}
          onShowPassword={onShowPassword}
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
        />
      </Container>
    </Box>
  );
};

export default Login;
