import * as Yup from "yup";

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email is required field!")
    .email("Invalid email format"),
  password: Yup.string().required("Password is required field!"),
});
