# App integration notes

Default: native website app; author pages in `src/pages/*.jsx` and use delivered SDKs (`@/api/joorchin`, `@/api/auth`, `@/api/hooks`).

- **Studio App ID**: `6b13b071bd228a81e55375cd` (`https://studio.joorchin.ai/6b13b071bd228a81e55375cd/`).
- **Models (`joorchin/models.json`)**:
  - `inquiry`: public `create` (`name`, `phone`, `projectType`, `preferredDate`, `trackingCode`, `message`); private `read`/`update`/`delete` (owner-only in Studio).
  - `artwork`: public `read`; owner-only `create`/`update`/`delete` (`frame`, `title`, `category`, `catName`, `year`, `location`, `camera`, `lens`, `exposure`, `span`, `aspect`, `imageKey`, `imageUrl`, `note`).
  - `print_edition`: public `read`; owner-only `create`/`update`/`delete` (`frame`, `title`, `en`, `edition`, `size`, `paper`, `year`, `price`, `currency`, `imageKey`, `imageUrl`, `sortOrder`).
  - `service`: public `read`; owner-only `create`/`update`/`delete` (`num`, `title`, `en`, `scope`, `time`, `price`, `bookingType`, `featured`, `sortOrder`).
- **Fallback behavior**: When `VITE_APP_ID` is unset or a public collection (`artwork`, `print_edition`, `service`) has no records yet, the UI falls back to the static catalog in `src/data/artworks.js`.
- **Local testing**: Set `VITE_APP_ID=6b13b071bd228a81e55375cd` and `JOORCHIN_LOCAL_API_URL` (or `VITE_JOORCHIN_SERVER_URL=https://api.joorchin.ai`) to proxy `/api/v1` during `pnpm dev`. Hosted previews inject `VITE_APP_ID` automatically.
