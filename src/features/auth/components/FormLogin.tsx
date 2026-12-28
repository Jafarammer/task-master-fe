import { type MouseEventHandler } from "react";
import type { FormikProps } from "formik";
import { Link as RouterLink } from "react-router-dom";
import type { ILoginPayload } from "../auth";
import {
  Box,
  TextField,
  Link,
  Button,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { formControlSX, fontBodySX, linkContainerSx } from "../styles";

interface FormLoginProps {
  formik: FormikProps<ILoginPayload>;
  onShowPassword: MouseEventHandler<HTMLButtonElement>;
  onMouseDown: MouseEventHandler<HTMLButtonElement>;
  onMouseUp: MouseEventHandler<HTMLButtonElement>;
  showPassword: boolean;
  loading: boolean;
}

const FormLogin = ({
  formik,
  onShowPassword,
  onMouseDown,
  onMouseUp,
  showPassword,
  loading,
}: FormLoginProps) => {
  return (
    <form onSubmit={formik.handleSubmit}>
      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="Email"
          size="small"
          name="email"
          type="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.touched.email && !!formik.errors.email}
        />
        {formik.touched.email && formik.errors.email && (
          <FormHelperText error>{formik.errors.email}</FormHelperText>
        )}
      </FormControl>

      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="Password"
          size="small"
          name="password"
          type={showPassword ? "text" : "password"}
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.touched.password && !!formik.errors.password}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    edge="end"
                    onClick={onShowPassword}
                    onMouseDown={onMouseDown}
                    onMouseUp={onMouseUp}
                  >
                    {showPassword ? (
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

        {formik.touched.password && formik.errors.password && (
          <FormHelperText error>{formik.errors.password}</FormHelperText>
        )}
      </FormControl>

      <Box sx={linkContainerSx()}>
        <Link
          component={RouterLink}
          to="/forgot-password"
          underline="none"
          fontWeight={500}
          color="textDisabled"
          sx={fontBodySX()}
          mb={3}
        >
          Forgot your password?
        </Link>
      </Box>

      <Button
        variant="contained"
        fullWidth
        color="primary"
        loading={loading}
        disabled={loading}
        type="submit"
      >
        Log In
      </Button>
    </form>
  );
};

export default FormLogin;
