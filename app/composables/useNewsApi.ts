import type { NewsApiResponse } from '~/types/news'

export function useFetchArticles(pageToken: Ref<string | null | undefined>) {
  return useFetch<NewsApiResponse>(
    () => {
      const token = pageToken.value
      return token ? `/api/news?page=${token}` : '/api/news'
    },
    { watch: [pageToken] },
  )
}

export function useFetchArticleById(id: string) {
  return useFetch<NewsApiResponse>(`/api/news/${id}`)
}
