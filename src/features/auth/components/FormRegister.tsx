import { type MouseEventHandler } from "react";
import { type FormikProps } from "formik";
import {
  TextField,
  Button,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import type { IRegisterPayload, TShowPassword } from "../auth";
import { formControlSX, fontBodySX } from "../styles";

interface FormRegisterProps {
  formik: FormikProps<IRegisterPayload>;
  loading: boolean;
  showPassword: TShowPassword;
  onTogglePassword: (field: keyof TShowPassword) => void;
  onMousePassword: MouseEventHandler<HTMLButtonElement>;
}

const FormRegister = ({
  formik,
  loading,
  onTogglePassword,
  onMousePassword,
  showPassword,
}: FormRegisterProps) => {
  return (
    <form onSubmit={formik.handleSubmit}>
      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="Full Name"
          size="small"
          name="fullName"
          type="text"
          value={formik.values.fullName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.touched.fullName && !!formik.errors.fullName}
        />
        {formik.touched.fullName && formik.errors.fullName && (
          <FormHelperText error>{formik.errors.fullName}</FormHelperText>
        )}
      </FormControl>

      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="email"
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
          type={showPassword.password ? "text" : "password"}
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={!!formik.touched.password && !!formik.errors.password}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility password"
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
        {formik.touched.password && formik.errors.password && (
          <FormHelperText error>{formik.errors.password}</FormHelperText>
        )}
      </FormControl>

      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          placeholder="Confirm Password"
          size="small"
          name="confirmPassword"
          type={showPassword.confirmPassword ? "text" : "password"}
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
                    aria-label="toggle password visibility confirm password"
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
        disabled={loading}
      >
        Register
      </Button>
    </form>
  );
};

export default FormRegister;
