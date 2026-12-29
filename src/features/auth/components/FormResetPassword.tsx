import { type MouseEventHandler } from "react";
import { type FormikProps } from "formik";
import type { IResetPasswordPayload, TShowPassword } from "../auth";
import {
  FormControl,
  FormHelperText,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { formControlSX, fontBodySX, buttonSX } from "../styles";

interface FormResetPasswordProps {
  formik: FormikProps<IResetPasswordPayload>;
  loading: boolean;
  showPassword: TShowPassword;
  onTogglePassword: (field: keyof TShowPassword) => void;
  onMousePassword: MouseEventHandler<HTMLButtonElement>;
}

const FormResetPassword = ({
  formik,
  loading,
  showPassword,
  onTogglePassword,
  onMousePassword,
}: FormResetPasswordProps) => {
  return (
    <form onSubmit={formik.handleSubmit}>
      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="New Password"
          size="small"
          name="newPassword"
          value={formik.values.newPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.touched.newPassword && !!formik.errors.newPassword}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle new password visibility"
                    edge="end"
                    onClick={() => onTogglePassword("password")}
                    onMouseDown={onMousePassword}
                    onMouseUp={onMousePassword}
                  >
                    {showPassword.password ? (
                      <VisibilityOff sx={fontBodySX()} />
                    ) : (
                      <Visibility sx={fontBodySX()} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        {formik.touched.newPassword && formik.errors.newPassword && (
          <FormHelperText error>{formik.errors.newPassword}</FormHelperText>
        )}
      </FormControl>

      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="Confirm Password"
          size="small"
          name="confirmPassword"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            !!formik.touched.confirmPassword && !!formik.errors.confirmPassword
          }
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle confirm password visibility"
                    edge="end"
                    onClick={() => onTogglePassword("confirmPassword")}
                    onMouseDown={onMousePassword}
                    onMouseUp={onMousePassword}
                  >
                    {showPassword.confirmPassword ? (
                      <VisibilityOff sx={fontBodySX()} />
                    ) : (
                      <Visibility sx={fontBodySX()} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
          <FormHelperText error>{formik.errors.confirmPassword}</FormHelperText>
        )}
      </FormControl>

      <Button
        variant="contained"
        fullWidth
        color="primary"
        type="submit"
        loading={loading}
        sx={buttonSX()}
        disabled={loading || !formik.isValid}
      >
        Save
      </Button>
    </form>
  );
};

export default FormResetPassword;
