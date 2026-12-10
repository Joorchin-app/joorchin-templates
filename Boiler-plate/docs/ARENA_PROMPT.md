# Prompt for an external builder

Connect this repository before generation and use this task:

> Build [BRIEF] in the existing Joorchin native scaffold at the repository root.
> First read AGENTS.md, then docs/SDK_GUIDE.md. Decide the data first: write
> joorchin/models.json for owner-editable content and list needed plugin ids in
> joorchin/plugins.json. Build pages in src/pages/*.jsx using only the delivered
> SDK (@/api/hooks, @/api/joorchin, @/api/plugins/*). Do not use fetch, localStorage
> as a database, fixtures, your own API client, or your own template. Do not edit
> platform files. Run pnpm test, pnpm build, pnpm export:joorchin and
> pnpm export:bundle, fill in JOORCHIN_INTEGRATION.md, and return the real results.
> Do not claim completion if any check fails.
