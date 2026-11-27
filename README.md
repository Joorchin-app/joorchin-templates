# J-T: Joorchin BYF template

A tested starting point for building an app with an external AI builder (Arena,
Lovable, Bolt, etc.) and importing it into Joorchin as a **Bring your frontend**
(`appMode: byf`) app.

## Use it
1. Click **Use this template** on GitHub (new independent repo) or fork it.
2. Connect that repo to your AI builder before generating.
3. Prompt: see [`docs/ARENA_PROMPT.md`](docs/ARENA_PROMPT.md).
4. Run the checks in [`START_HERE.md`](START_HERE.md); CI runs them on every push.
5. In Joorchin Studio: **Bring my own frontend** -> create app -> Source settings ->
   connect GitHub, or upload `joorchin-source.tar.gz` from `pnpm export:joorchin`.
6. Wait for the preview to be *ready* (a `partial` import is not accepted).

## Docs
- [`docs/FLOW.md`](docs/FLOW.md): the full flow, import paths, limits
- [`docs/FINDINGS.md`](docs/FINDINGS.md): defects found in a real Arena export and their fixes
- [`docs/ACCEPTANCE.md`](docs/ACCEPTANCE.md): what was verified and what is still open
