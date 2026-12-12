# Build and import

1. Create a repository from J-T and connect the builder to that checkout.
2. Use the root native scaffold and task in ARENA_PROMPT.md.
3. The agent edits pages/content/styles, declares models and adds real image bytes.
4. Run tests and `pnpm build`. Both exporters independently run compatibility and
   root/preview-base builds; artifacts are generated only after those pass.
5. Connect Git/source to a **website** app, or import the exported full bundle.
   Joorchin validates with a trusted validator before source mutation/provisioning.
6. Validate the imported preview, real data writes, asset requests and plugin setup.
   Publishing is separate and is not implied by any source check.

For explicitly customer-owned BYF apps, work in `starters/byf/` as a separate
project and create a BYF app. It is still a Vite/static target. Source/Git imports
require the repository contract; missing markers do not silently skip checks.
Legacy full bundles without markers undergo structural Vite validation. Backend-only
apps are outside frontend validation. No supported frontend path accepts Next.js,
server API routes, standalone SQL dependencies or a fake build command.
