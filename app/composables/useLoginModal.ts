export const useLoginModal = () => {
  const showLoginModal = useState<boolean>("show_login_modal", () => false);
  const newsArticleTitle = useState<string | null>(
    "news_article_title",
    () => null,
  );

  const setLoginModalVisibility = (value: boolean) => {
    showLoginModal.value = value;
  };

  const setNewsArticleTitle = (title: string | null) => {
    newsArticleTitle.value = title;
  };

  return {
    showLoginModal,
    newsArticleTitle,
    setLoginModalVisibility,
    setNewsArticleTitle,
  };
};
