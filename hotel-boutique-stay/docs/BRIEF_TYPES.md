# Brief types: what to declare and build

Pick the closest row before writing code, then adjust. "Plugins" go in `joorchin/plugins.json`; "models" in
`joorchin/models.json`. Plugin ids are from `joorchin/contracts/plugin-catalog.json`. Pages named in the
"Installed by plugin" column are written by Joorchin on install: link to them, do not rebuild them.

| Brief | Plugins | Your models | Pages you build | Installed by plugin | Dashboard |
| --- | --- | --- | --- | --- | --- |
| Brochure / company site | `forms`, `contact-info` | `service` or `team_member` if the owner edits them | Home, About, Services, Contact | Forms | Only for your models |
| Portfolio / studio | `forms`, `contact-info` | `project` (slug, title, summary, images, `published`, `sortOrder`) | Home, Projects list, Project detail, Contact | Forms | Yes: projects (`examples/dashboard/`) |
| Blog / magazine | `cms`, `forms`, `newsletter` | none (posts are plugin data) | Home, Blog list/detail styling, About | Cms | Plugin admin |
| Online shop | `ecommerce`, `delivery`, `auth`, `contact-info` | none for products | Home, collection landing sections, About | Shop, Account, Auth, Admin | Plugin admin |
| Appointments / clinic / salon | `bookings`, `auth`, `forms`, `contact-info` | `service_profile` only for extra editorial content | Home, Services, About, Contact | Bookings, Account, Auth, Admin | Plugin admin |
| Restaurant / cafe | `restaurant-menu`, `forms`, `contact-info` | none | Home, Menu styling, Contact | plugin menu pages | Plugin admin |
| Real estate / directory | `listings`, `forms`, `maps`, `contact-info` | none | Home, Listing landing sections | plugin listing pages | Plugin admin |
| Courses | `academy`, `auth`, `payments` | none | Home, About | Academy, Account, Auth | Plugin admin |
| Waitlist / launch page | `waitlist`, `contact-info` | none | One page | none | None |

## Decide, in this order

1. Is it a capability with money, schedules, sign-in or an inbox? Use the plugin; a model is the wrong tool.
2. Does the owner edit the content later? Make it a model with `published` and (if ordered) `sortOrder`.
3. Is it fixed brand copy that only a developer changes (hero text, values)? Keep it in `src/`.
4. Does the owner need to manage it? Plugin admin if a plugin owns it, otherwise `examples/dashboard/`.

Never mix: shop data in generic models, hand-built carts or booking calendars, a custom login.
If the brief needs something no plugin or model covers, record it as a gap in `JOORCHIN_INTEGRATION.md`
and stop; do not invent an endpoint.
