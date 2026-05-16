import type { AuthUser } from "~/types/auth";
// interface AuthUser {
//   email: string;
//   password: string;
// }

export const useAuth = () => {
  const user = useState<AuthUser | null>("auth_user", () => null);

  const authCookie = useCookie<string | null>("auth_token", {
    default: () => null,
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: "lax",
  });

  const isAuthLoading = ref<boolean>(false);
  const loginError = ref<string | null>(null);

  const isUserLoggedIn = computed(() => {
    return !!authCookie.value;
  });

  const login = async (payload: AuthUser) => {
    try {
      loginError.value = null;
      isAuthLoading.value = true;
      const response = await $fetch<{
        success: boolean;
        token: string;
      }>("/api/auth/login", {
        method: "POST",
        body: payload,
      });
      // console.log("hi", response);

      authCookie.value = response.token;
    } catch (error) {
      console.error("Login error", error);
      //assuming base case that login credentails were incorrect
      return "Incorrect credentials";
    } finally {
      isAuthLoading.value = false;
    }
  };

  return {
    user,
    authCookie,
    isAuthLoading,
    loginError,
    isUserLoggedIn,
    login,
  };
};
