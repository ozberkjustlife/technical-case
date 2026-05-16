import type { AuthUser } from "~/types/auth";
// interface AuthUser {
//   email: string;
//   password: string;
// }

export const useAuth = () => {
  const user = useState<AuthUser | null>("auth_user", () => null);

  const token = useCookie<string | null>("auth_token", { default: () => null });

  const isAuthLoading = ref<boolean>(false);
  const loginError = ref<string | null>(null);

  const isUserLoggedIn = computed(() => {
    return !!token.value;
  });

  const login = async (payload: AuthUser) => {
    try {
      loginError.value = null;
      isAuthLoading.value = true;
    } catch (e) {
      console.error(e);
    }
  };

  return {
    user,
    token,
    isAuthLoading,
    loginError,
    isUserLoggedIn,
    login,
  };
};
