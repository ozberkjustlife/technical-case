import { AuthUser } from "~/types/auth";

export const useAuth = () => {
  const user = useState<AuthUser | null>("auth_user", () => null);

  const token = useCookie<string | null>("auth_token", { default: () => null });

  const isAuthLoading = ref<boolean>(false);
  const loginError = ref<string | null>(null);

  const isUserLoggedIn = computed(() => {
    return !!token.value;
  });

  const login = async () => {
    try {
      loginError.value = null;
      isAuthLoading.value = true;
    } catch (e) {
      console.error(e);
    }
  };
};
