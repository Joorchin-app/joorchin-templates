# versatile-project-management-app — parity

## Ported
- Original pages, components, content, styles and available assets.
- Canonical SDK, build, pnpm lockfile, protected scaffold, source and bundle exporters.
- Dashboard/project/board/list/calendar/task/team/settings/onboarding UI and industry templates in `src/site`.
- Client loaders replace Next server pages; custom models replace PostgreSQL/Drizzle reads and common CRUD actions. Opaque platform IDs replace SQL serial IDs.

## Changed
- Source document language/direction and head metadata are restored by `src/components/PortSiteMetadata.jsx`, without editing protected `index.html`. Fonts formerly requested from Google CSS in the source head are self-hosted where applicable.
- Moved the source runtime to canonical native React/Vite; see root `PARITY.md`.
- The floating «Template setup / راه‌اندازی قالب» box added during the port is removed, along with any preview warning it carried. The gaps listed below still apply.

## Not ported / setup gaps
- Private app-owner workspace only. Team cards are assignment metadata, not authentication or shared-account authority. Shared membership/invitations and identity switching require a designed role policy/auth UX. Sign in via the platform.
- Atomic project/task cascades, member/label cleanup, full reset, automatic activity logging and sample task/team seeding are not implemented. UI actions reject unsupported operations, rather than simulating them. Onboarding creates an empty workspace. Concurrent multi-record operations (column ordering/moves and project workflow creation) are not transactional; partial failures are not rolled back.
- No migration of existing PostgreSQL rows. Provision models through import, then verify all CRUD/relations/permissions against a real app before production use. The list loader requests up to 1000 rows per model; pagination beyond that is not implemented.

## Required acceptance
- Import into a confirmed website app; verify real identity and asset provisioning.
- Check every route at mobile/desktop widths, RTL/English switching and browser navigation under the real deployment base.
- With an unconfigured app or denied permissions, ensure no writes occur and no successful submission/charge is claimed.
- In a configured app, submit each supported form, verify the actual saved row and test failed/denied writes.
- Check app-owner/private-read permissions from an anonymous visitor and a different authenticated visitor.
- Set the real `VITE_SITE_URL` before release for sitemap generation.
