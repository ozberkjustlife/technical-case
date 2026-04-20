import type { Article } from '~/types/news'

export const FALLBACK_ARTICLE_TITLE = 'Untitled article'

export function getArticleTitle(article?: Pick<Article, 'title'> | null) {
  return article?.title?.trim() || FALLBACK_ARTICLE_TITLE
}

export function getArticleDescription(article?: Pick<Article, 'description'> | null) {
  return article?.description?.trim() || 'Read the latest headlines and breaking stories on NewsHub.'
}

export function formatArticleDate(dateValue?: string | null) {
  if (!dateValue) {
    return null
  }

  const parsedDate = new Date(dateValue)

  if (Number.isNaN(parsedDate.getTime())) {
    return null
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsedDate)
}
