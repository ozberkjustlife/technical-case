export default defineNuxtPlugin(() => {
  const { user, isHydrated, storageKey } = useAuth()

  if (!isHydrated.value) {
    const storedUser = localStorage.getItem(storageKey)

    if (storedUser) {
      try {
        user.value = JSON.parse(storedUser)
      }
      catch {
        localStorage.removeItem(storageKey)
      }
    }

    isHydrated.value = true
  }

  watch(
    user,
    (nextUser) => {
      if (nextUser) {
        localStorage.setItem(storageKey, JSON.stringify(nextUser))
        return
      }

      localStorage.removeItem(storageKey)
    },
    { deep: true },
  )
})
