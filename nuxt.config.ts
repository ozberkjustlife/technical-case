export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  devtools: { enabled: true },
  css: ["~/assets/styles/main.scss"],
  runtimeConfig: {
    newsApiKey: "",
    auth: {
      email: "editor@newshub.local",
      password: "ReadMore123!",
      name: "News Reader",
    },
    public: {
      siteUrl: "http://localhost:3000",
    },
  },
});
