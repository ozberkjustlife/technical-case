import type { NewsApiResponse } from "~/types/news";

export function useFetchArticles(pageToken: Ref<string | null | undefined>) {
  return useFetch<NewsApiResponse>(
    () =>
      pageToken.value
        ? `/api/news/getArticleList?page=${pageToken.value}`
        : "/api/news/getArticleList",
    { watch: [pageToken] },
  );
}

export function useFetchArticleById(id: string) {
  return useAsyncData(() =>
    $fetch<NewsApiResponse>(`/api/news/getArticle?id=${id}`),
  );
}
