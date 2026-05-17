export default defineEventHandler(async (event) => {
  // test creds =>
  //     email: abhishek@test.com
  //     password:Qwerty@123

  const { email, password } = await readBody(event);

  if (email !== "abhishek@test.com" || password !== "Qwerty@123") {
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
