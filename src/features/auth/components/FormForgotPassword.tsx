import { type FormikProps } from "formik";
import type { IForgotPasswordPayload } from "../auth";
import { FormControl, FormHelperText, TextField, Button } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { buttonSX, formControlSX } from "../styles";

interface FormForgotPasswordProps {
  formik: FormikProps<IForgotPasswordPayload>;
  loading: boolean;
  onBack: () => void;
}

const FormForgotPassword = ({
  formik,
  loading,
  onBack,
}: FormForgotPasswordProps) => {
  return (
    <form onSubmit={formik.handleSubmit}>
      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="Email Address"
          size="small"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.touched.email && !!formik.errors.email}
        />
        {formik.touched.email && formik.errors.email && (
          <FormHelperText error>{formik.errors.email}</FormHelperText>
        )}
      </FormControl>

      <Button
        variant="contained"
        fullWidth
        color="primary"
        type="submit"
        disabled={loading || !formik.isValid}
        sx={buttonSX()}
      >
        Send recovery instructions
      </Button>
      <Button
        variant="text"
        fullWidth
        color="inherit"
        startIcon={<ArrowBack />}
        onClick={onBack}
      >
        Return to login page
      </Button>
    </form>
  );
};

export default FormForgotPassword;
