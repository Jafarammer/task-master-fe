import { useNavigate } from "react-router-dom";
import useForgotPassword from "../hooks/useForgotPassword";
import FormForgotPassword from "../components/FormForgotPassword";
import { Box, Typography, Container } from "@mui/material";
import { containerSx, fontTitleSX, fontBodySX } from "../styles";

const ForgotPassword = () => {
  // router
  const navigate = useNavigate();
  //   hooks
  const forgotPassword = useForgotPassword();
  //   function event
  const onBack = (): void => {
    navigate("/login");
  };
  return (
    <Box component={"div"} sx={containerSx()}>
      <Typography sx={fontTitleSX()}>Forgot Password?</Typography>
      <Typography sx={fontBodySX()} color="textDisabled" mb={2}>
        Enter your email to receive password recovery instructions.
      </Typography>
      <Container maxWidth="xs">
        <FormForgotPassword
          formik={forgotPassword.formik}
          loading={forgotPassword.loading}
          onBack={onBack}
        />
      </Container>
    </Box>
  );
};

export default ForgotPassword;
