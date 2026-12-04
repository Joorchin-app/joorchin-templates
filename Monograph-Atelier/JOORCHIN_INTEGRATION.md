# App integration notes

Default: native website app; author pages in `src/pages/*.jsx` and use delivered SDKs (`@/api/joorchin`, `@/api/auth`, `@/api/hooks`).

- **Studio App ID**: `6b129a6f225aafd52f75867a` (`https://studio.joorchin.site/6b129a6f225aafd52f75867a/`).
- **Models (`joorchin/models.json`)**:
  - `inquiry`: public `create` (`name`, `phone`, `projectType`, `preferredDate`, `trackingCode`, `message`); private `read`/`update`/`delete` (owner-only in Studio).
  - `artwork`: public `read`; owner-only `create`/`update`/`delete` (`frame`, `title`, `category`, `catName`, `year`, `location`, `camera`, `lens`, `exposure`, `span`, `aspect`, `imageKey`, `imageUrl`, `note`).
  - `print_edition`: public `read`; owner-only `create`/`update`/`delete` (`frame`, `title`, `en`, `edition`, `size`, `paper`, `year`, `price`, `currency`, `imageKey`, `imageUrl`, `sortOrder`).
  - `service`: public `read`; owner-only `create`/`update`/`delete` (`num`, `title`, `en`, `scope`, `time`, `price`, `bookingType`, `featured`, `sortOrder`).
- **Fallback behavior**: When `VITE_APP_ID` is unset or a public collection (`artwork`, `print_edition`, `service`) has no records yet, the UI falls back to the static catalog in `src/data/artworks.js`.
- **Local testing**: Set `VITE_APP_ID=6b129a6f225aafd52f75867a` and `JOORCHIN_LOCAL_API_URL` to your Joorchin Core origin to proxy `/api/v1` during `pnpm dev`. Hosted previews inject `VITE_APP_ID` automatically.
