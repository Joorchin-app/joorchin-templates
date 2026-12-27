/**
 * The whole contact bundle: { channels, byPlacement, byKind, version }.
 * Each channel is { id, kind, group, label, value, href, icon, placements, data }.
 * Use `href` for links and `value` for display. Never throws for an empty site.
 * @returns {Promise<ContactInfoBundle>}
 */
export function getContactInfo(): Promise<ContactInfoBundle>;
/**
 * Channels for one place (`header|footer|contact|about|floating`), or all.
 * @param {ContactPlacement} [placement]
 * @returns {Promise<ContactChannel[]>}
 */
export function getContactChannels(placement?: ContactPlacement): Promise<ContactChannel[]>;
/**
 * First channel of a kind (e.g. 'instagram', 'phone', 'address'), or null.
 * @param {string} kind
 * @returns {Promise<ContactChannel | null>}
 */
export function getContactChannel(kind: string): Promise<ContactChannel | null>;
/**
 * React hook: { info, channels, byPlacement, byKind, loading, error }.
 * Renders as empty (never undefined) while loading or on failure.
 * @returns {ContactInfoState}
 */
export function useContactInfo(): ContactInfoState;
/** Test seam: forget the in-memory copy. */
export function resetContactInfoCache(): void;
export type ContactPlacement = "header" | "footer" | "contact" | "about" | "floating";
export type ContactChannel = {
    id: string;
    kind: string;
    group: "social" | "messaging" | "phone" | "email" | "location" | "hours" | "web" | "other";
    label: string;
    labelEn: string | null;
    value: string;
    href: string | null;
    icon: string;
    placements: ContactPlacement[];
    data: Record<string, unknown>;
    sort: number;
};
export type ContactInfoBundle = {
    version: string;
    updatedAt: string;
    channels: ContactChannel[];
    byPlacement: Record<ContactPlacement, ContactChannel[]>;
    byKind: Record<string, ContactChannel[]>;
};
export type ContactInfoState = {
    info: ContactInfoBundle;
    channels: ContactChannel[];
    byPlacement: ContactInfoBundle["byPlacement"];
    byKind: ContactInfoBundle["byKind"];
    loading: boolean;
    error: unknown;
};
