import type { AuthUser, loggedInUser } from "~/types/auth";

export const useAuth = () => {
  const user = useState<loggedInUser | null>("auth_user", () => null);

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

  onBeforeMount(() => {
    // we can add a /user endpoint to fetch the details again from the
    // BE incase of refresh or re-instating the session like opening the tab again
    if (authCookie.value) {
      user.value = {
        email: "abhishek@test.com",
        firstName: "Abhishek",
        surName: "Kapoor",
      };
    }
  });

  const login = async (payload: AuthUser) => {
    try {
      loginError.value = null;
      isAuthLoading.value = true;
      const response = await $fetch<{
        success: boolean;
        token: string;
        user: loggedInUser;
      }>("/api/auth/login", {
        method: "POST",
        body: payload,
      });

      authCookie.value = response.token;
      user.value = response.user;
    } catch (error) {
      console.error("Login error", error);
      //assuming base case that login credentails were incorrect
      return "Incorrect credentials";
    } finally {
      isAuthLoading.value = false;
    }
  };

  const logUserOut = () => {
    //since we are fetching cookie/token from BE, best we have an api to invalidate the session altogether
    authCookie.value = null;
    user.value = null;
  };

  return {
    user,
    authCookie,
    isAuthLoading,
    loginError,
    isUserLoggedIn,
    login,
    logUserOut,
  };
};
