export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const page = typeof query.page === 'string' ? query.page : undefined

  return fetchNewsApi({
    page,
    size: 10,
  })
})
