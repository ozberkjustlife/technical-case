import type { NewsApiResponse, GetArticleList } from "~/types/news";

export default defineEventHandler(async (event) => {
  try {
    const {
      public: { newsApiKey },
    } = useRuntimeConfig();

    const { page } = getQuery<GetArticleList>(event);

    return await $fetch<NewsApiResponse>("https://newsdata.io/api/1/latest", {
      query: {
        apikey: newsApiKey,
        size: 10,
        ...(page ? { page } : {}),
      },
    });
  } catch (error) {
    console.error(error);
    return error;
  }
});
