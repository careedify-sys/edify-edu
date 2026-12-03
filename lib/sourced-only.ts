// lib/sourced-only.ts
//
// Programmes whose pages print only what a source backs (the BCA P0 cleanup of
// 2 Dec 2026, extended to MA on 3 Dec 2026, audits/ma-inventory-2026-12-03.md
// section 2D). One predicate for the template lines that hold no university
// source on these programmes: the mobile-app and unbacked live-session lines,
// the capstone row, the start-date, document and entrance-test admission
// lines, the "strong institutional credibility" clause and the industry
// project clause. The BCA lines read the same as before; MA joins them.
//
// No imports: client components use it too.

const SOURCED_ONLY_PROGRAMMES: ReadonlySet<string> = new Set(['BCA', 'MA'])

/** True for a programme whose pages print a template claim only when a source backs it. */
export function isSourcedOnlyProgramme(program: string | null | undefined): boolean {
  return !!program && SOURCED_ONLY_PROGRAMMES.has(program)
}
