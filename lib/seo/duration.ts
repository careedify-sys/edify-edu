// lib/seo/duration.ts
//
// Programme duration in whole years for schema timeToComplete / timeRequired /
// courseWorkload. Reads the first number in the duration string. Stripping
// every non-digit, the old parse, turned "2 Years (4 Semesters)" into P24Y and
// "3 Years (Hons) / 4 Years" into P34Y (QA 2026-11-28). The BBA hub and
// SchemaBlock fix (911d45c) used the same first-number rule inline.

export function durationYears(duration: string | undefined, fallback: number): number {
  return parseInt(duration?.match(/\d+/)?.[0] || String(fallback), 10) || fallback
}
