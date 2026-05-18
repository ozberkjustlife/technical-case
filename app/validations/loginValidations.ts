//REDOS safe regex - can be re-used in sections like `Subscribe to newsletter etc`
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateUserCredentials = (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;
  let errors = {
    email: "",
    password: "",
  };

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Invalid email address";
  }

  if (!password.trim()) {
    errors.password = "Password is required";
  }

  return {
    isValid: !errors.email && !errors.password,
    errors,
  };
};
