import type { AuthUser } from "~/types/auth";
import { validateUserCredentials } from "~/validations/loginValidations";

export default defineEventHandler(async (event) => {
  // test creds =>
  //     email: abhishek@test.com
  //     password:Qwerty@123

  const body = await readBody<AuthUser>(event);

  //revalidating to ensure credentials are not changed via a thirdparty tools
  const isValidCredential: boolean = validateUserCredentials(body).isValid;
  if (
    !isValidCredential ||
    body.email !== "abhishek@test.com" ||
    body.password !== "Qwerty@123"
  ) {
    throw createError({
      statusCode: 401,
      statusMessage: "Invalid credentials",
    });
  }

  return {
    success: true,
    token: "loggedIn",
    user: {
      email: "abhishek@test.com",
      firstName: "Abhishek",
      surName: "Kapoor",
    },
  };
});
