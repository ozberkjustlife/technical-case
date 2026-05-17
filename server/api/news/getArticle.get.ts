import type { NewsApiResponse, GetArticleQuery } from "~/types/news";

export default defineEventHandler(async (event) => {
  try {
    const {
      public: { newsApiKey },
    } = useRuntimeConfig();

    const { id } = getQuery<GetArticleQuery>(event);

    if (!id) {
      throw createError({
        statusCode: 400,
        statusMessage: "Article ID missing",
      });
    }
    return await $fetch<NewsApiResponse>(
      `https://newsdata.io/api/1/latest?apikey=${newsApiKey}&id=${id}`,
    );
  } catch (error) {
    console.error(error);
    return error;
  }
});
