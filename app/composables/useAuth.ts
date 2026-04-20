import type { AuthUser } from '~/types/auth'

const AUTH_STORAGE_KEY = 'newshub-auth-user'

export function useAuth() {
  const user = useState<AuthUser | null>('auth-user', () => null)
  const isHydrated = useState<boolean>('auth-user-hydrated', () => false)

  const isLoggedIn = computed(() => user.value !== null)

  function setUser(nextUser: AuthUser) {
    user.value = nextUser
  }

  function logout() {
    user.value = null
  }

  return {
    user,
    isLoggedIn,
    isHydrated,
    setUser,
    logout,
    storageKey: AUTH_STORAGE_KEY,
  }
}
