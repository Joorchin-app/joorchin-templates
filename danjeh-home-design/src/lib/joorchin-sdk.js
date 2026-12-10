import { APP_ID } from "@/api/joorchin";

/**
 * Danjeh Home — the site's single backend identity seam.
 *
 * Everything the site needs about "are we connected to a Joorchin app" comes
 * from here, and the value itself is supplied by the delivered SDK
 * (`@/api/joorchin` exports `APP_ID`), never read from `import.meta.env` by
 * site code. Reads and writes go through the delivered SDK files
 * (`@/api/hooks`, `@/api/joorchin`, `@/api/plugins/*`); this module no longer
 * builds transports, API origins or token storage of its own.
 *
 * - **Same origin.** The delivered SDK calls relative `/api/...` paths on this
 *   origin, so preview containers and the local Vite proxy keep working with
 *   no API host configured here.
 * - **Sessions.** Tokens live in the delivered auth helpers (`@/api/auth` and
 *   `@/api/plugins/auth`), shared with the platform preview — no second
 *   storage mechanism.
 * - **No identity, no backend.** Without an app id the site is a local
 *   preview: callers fall back to their empty/demo states instead of
 *   pretending to talk to a backend.
 */

export { APP_ID };

/** True when the site runs inside a Joorchin-hosted app. */
export const isHosted = Boolean(APP_ID);
