import type { MouseEventHandler } from "react";
import { type FormikProps } from "formik";
import type { IUpdateSecurityPayload, TShowPassword } from "../profile";
import {
  TextField,
  FormControl,
  FormHelperText,
  Stack,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { fontBodySX, formControlSX } from "../styles";

interface FormSecurityProps {
  formik: FormikProps<IUpdateSecurityPayload>;
  openFormSecurity: () => void;
  loading: boolean;
  onTogglePassword: (field: keyof TShowPassword) => void;
  onMousePassword: MouseEventHandler<HTMLButtonElement>;
  showPassword: TShowPassword;
}

const FormSecurity = ({
  formik,
  openFormSecurity,
  loading,
  onTogglePassword,
  onMousePassword,
  showPassword,
}: FormSecurityProps) => {
  return (
    <form onSubmit={formik.handleSubmit}>
      <FormControl fullWidth sx={formControlSX()}>
        <TextField
          name="currentPassword"
          placeholder="Current Password"
          size="small"
          type={showPassword.currentPassword ? "text" : "password"}
          value={formik.values.currentPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            !!formik.touched.currentPassword && !!formik.errors.currentPassword
          }
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle current password visibility password"
                    onClick={() => onTogglePassword("currentPassword")}
                    onMouseDown={onMousePassword}
                    onMouseUp={onMousePassword}
                  >
                    {showPassword.currentPassword ? (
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
        {formik.touched.currentPassword && formik.errors.currentPassword && (
          <FormHelperText error>{formik.errors.currentPassword}</FormHelperText>
        )}
      </FormControl>

      <Stack direction={{ xs: "column", md: "row" }} spacing={4} mt={3}>
        <FormControl fullWidth sx={formControlSX()}>
          <TextField
            name="newPassword"
            placeholder="New Password"
            size="small"
            value={formik.values.newPassword}
            type={showPassword.newPassword ? "text" : "password"}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.newPassword && !!formik.errors.newPassword}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle new password visibility password"
                      onClick={() => onTogglePassword("newPassword")}
                      onMouseDown={onMousePassword}
                      onMouseUp={onMousePassword}
                    >
                      {showPassword.newPassword ? (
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
            name="confirmPassword"
            placeholder="Confirm Password"
            size="small"
            value={formik.values.confirmPassword}
            type={showPassword.confirmPassword ? "text" : "password"}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              !!formik.touched.confirmPassword &&
              !!formik.errors.confirmPassword
            }
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle current password visibility password"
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
            <FormHelperText error>
              {formik.errors.confirmPassword}
            </FormHelperText>
          )}
        </FormControl>
      </Stack>

      <Stack
        direction={"row"}
        justifyContent={"right"}
        alignItems={"center"}
        my={3}
        gap={2}
      >
        <Button variant="contained" color="inherit" onClick={openFormSecurity}>
          Cancel
        </Button>
        <Button
          type="submit"
          loading={loading}
          variant="contained"
          disabled={loading || !formik.isValid}
        >
          Save Password
        </Button>
      </Stack>
    </form>
  );
};

export default FormSecurity;
