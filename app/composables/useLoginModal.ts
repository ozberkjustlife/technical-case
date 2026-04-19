export function useLoginModal() {
  const isOpen = useState<boolean>('login-modal-open', () => false)
  const articleTitle = useState<string | null>('login-modal-article-title', () => null)

  function openLoginModal() {
    isOpen.value = true
  }

  function closeLoginModal() {
    isOpen.value = false
  }

  function setLoginModalArticleTitle(title: string | null) {
    articleTitle.value = title?.trim() || null
  }

  return {
    isOpen,
    articleTitle,
    openLoginModal,
    closeLoginModal,
    setLoginModalArticleTitle,
  }
}
