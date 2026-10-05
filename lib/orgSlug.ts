// Mirrors checkin-app's lib/orgSlug.ts by hand — the two repos can't
// literally share code, same convention as this repo's own lib/pricing.ts.
// Validation is re-run authoritatively on checkin-app's side at checkout
// time; this is only for the live availability check and the org-name ->
// slug suggestion in the signup form below.
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MIN_LENGTH = 2;
const MAX_LENGTH = 40;

export function normalizeOrgSlug(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidOrgSlug(slug: string): boolean {
  return slug.length >= MIN_LENGTH && slug.length <= MAX_LENGTH && SLUG_PATTERN.test(slug);
}

export function suggestOrgSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_LENGTH);
}
