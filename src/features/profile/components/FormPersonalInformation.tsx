import type { Dispatch, SetStateAction } from "react";
import {
  TextField,
  FormControl,
  FormHelperText,
  FormLabel,
  Stack,
  Button,
} from "@mui/material";
import { type FormikProps } from "formik";
import type { IUpdateProfilePayload } from "../profile";
import { formLabelSX } from "../styles";

interface FormPersonalInformationProps {
  formik: FormikProps<IUpdateProfilePayload>;
  loading: boolean;
  isUpdateProfile: boolean;
  setIsUpdateProfile: Dispatch<SetStateAction<boolean>>;
}

const FormPersonalInformation = ({
  formik,
  loading,
  isUpdateProfile,
  setIsUpdateProfile,
}: FormPersonalInformationProps) => {
  return (
    <form onSubmit={formik.handleSubmit}>
      <Stack direction={{ xs: "column", md: "row" }} mt={5} mb={3} spacing={4}>
        <FormControl fullWidth>
          <FormLabel sx={formLabelSX()}>Full Name</FormLabel>
          <TextField
            type="text"
            name="fullName"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.fullName && !!formik.errors.fullName}
            slotProps={{
              input: {
                readOnly: !isUpdateProfile,
              },
            }}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <FormHelperText error>{formik.errors.fullName}</FormHelperText>
          )}
        </FormControl>

        <FormControl fullWidth>
          <FormLabel sx={formLabelSX()}>Email</FormLabel>
          <TextField
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!formik.touched.email && !!formik.errors.email}
            slotProps={{
              input: {
                readOnly: !isUpdateProfile,
              },
            }}
          />
          {formik.touched.email && formik.errors.email && (
            <FormHelperText error>{formik.errors.email}</FormHelperText>
          )}
        </FormControl>
      </Stack>

      <Stack
        direction={"row"}
        justifyContent={"right"}
        alignItems={"center"}
        mb={3}
        gap={2}
      >
        {isUpdateProfile && (
          <Button
            variant="contained"
            color="inherit"
            onClick={() => {
              formik.resetForm();
              setIsUpdateProfile(false);
            }}
          >
            Cancel
          </Button>
        )}
        <Button
          variant="contained"
          color="primary"
          onClick={() => setIsUpdateProfile(true)}
          type={isUpdateProfile ? "submit" : "button"}
          disabled={
            loading || (isUpdateProfile && (!formik.dirty || !formik.isValid))
          }
          loading={loading}
        >
          {isUpdateProfile && "Save"}
          {!isUpdateProfile && "Update Profile"}
        </Button>
      </Stack>
    </form>
  );
};

export default FormPersonalInformation;
