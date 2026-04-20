interface NewsApiQuery {
  id?: string
  page?: string
  size?: number
}

export async function fetchNewsApi(query: NewsApiQuery) {
  const config = useRuntimeConfig()

  if (!config.newsApiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'News API key is not configured.',
    })
  }

  return $fetch('https://newsdata.io/api/1/latest', {
    query: {
      apikey: config.newsApiKey,
      ...query,
    },
  })
}
