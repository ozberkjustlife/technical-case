# Project Changes Overview

## Made a .env file

- Created and added NUXT_NEWS_API_KEY in this file after generating the key from https://newsdata.io/

## Auth and Login Modal

- Added global login modal rendering in `app/app.vue` (line - 1 to 8 and 14) so it’s available across all pages.
- Added shared modal state in `app/composables/useLoginModal.ts`.
- Added shared auth state in `app/composables/useAuth.ts`.
- Added client-side auth persistence with `localStorage` in `app/plugins/auth.client.ts`.
- Created the login UI and submit flow in `app/components/LoginModal.vue`.

---

## Navbar

Updated `app/components/AppNavbar.vue` (line 1 to 19, 35 to 47, 132 to 144, 166 to 179):

- Logged out users see **Login**
- Logged in users see the **user name** and **Logout**
- Clicking **Login** opens the modal

---

## Server-side Login Validation

- Added static auth credentials to `nuxt.config.ts` (line 6 to 11 and 13).
- Added typed auth models in `app/types/auth.ts`.
- Added `POST /api/auth/login` in `server/api/auth/login.post.ts`.

---

## News API Refactor

- Moved news fetching behind Nuxt server routes instead of calling the external API directly from the client.
- Added shared News API server utility in `server/utils/newsApi.ts`.
- Added list endpoint in `server/api/news/index.get.ts`.
- Added detail endpoint in `server/api/news/[id].get.ts`.
- Updated `app/composables/useNewsApi.ts` to call internal endpoints.

---

## News Detail Context

- Updated `app/pages/news/[id].vue` so the login modal shows the article-title message only on the detail page.
- Cleared that modal context when leaving the detail page.

---

## SEO and Type Safety

- Added app-level `lang` and title template in `app/app.vue`.
- Improved homepage SEO in `app/pages/index.vue`
  (
  line -- 2,
  line -- 10 to 12,
  line -- 42 to 55,
  line --79,
  line -- 86 to 89
  ).
- Added hardcoded color for adds fixed lightness which was giving build
  error, because it will be deprecated later. It can also be fixed by color.adjust(#e5e7eb, $lightness: 3%) 50%.

- Improved detail-page SEO in `app/pages/news/[id].vue`
- Added canonical URLs for list and detail pages.
- Removed unsafe null assumptions on article access.
  (
  line -- 2 to 6,
  line -- 12 to 15,
  line -- 18, 19,
  line - 23, 24, 25,
  line -- 27 to 47,
  line -- 57, 80, 87, 102, 108, 120,

  ).

---

## UI / Data Cleanup

- Added article helper utilities in `app/utils/article.ts` for:
  - Fallback title
  - Fallback description
  - Formatted publish date

- Updated `app/components/ArticleCard.vue` (line 3 and further) to use safe title/date helpers.
- Updated `ThePagination.vue` with aria-hidden.
- Added modal scroll locking and focus-visible styles in `main.scss` (line  
  45 and 47 to 49).

# Environment

- Added .env (line 1) to use NUXT_NEWS_API_KEY so the key is server-side,
  not public.
  Verification

Ran a production build with npm.cmd run build.
Build passed successfully.
