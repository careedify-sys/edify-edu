// lib/seo/ma-deb-lines.ts
//
// The fixed UGC-DEB register lines for MA pages, in one import-free module so
// client components (UniHero, ApprovalBadges, QuickFactsCard via deb-basis)
// and the server-only guide loader (lib/ma-guides.ts) print the same words.
//
// Source of every line: the UGC-DEB programme register, deb.ugc.ac.in/Home/HEI_Prog_List
// (mode column), as read into audits/verify/ma/<id>.json and the gate lists in
// lib/seo/ma-deb-subjects.ts. A line prints only where those lists say so.
//
// QA F2 (3 Dec 2026, audits/qa/2026-12-03-ma-module-qa.md): MA pages printed
// "Yes. {uni} is UGC DEB approved" and "recognised by UGC DEB" on the same
// page as the per-subject register line that says the opposite.

/** A subject with no online register row (MA_SUBJECT_NOT_DEB_ONLINE). */
export const MA_SUBJECT_NOT_DEB_ONLINE_LINE = 'The UGC-DEB register shows no online entry for this MA subject in 2025-26 or 2026-27.'

/** A university with no online MA row at all (MA_NO_ONLINE_MA). */
export const MA_NO_ONLINE_MA_LINE = 'The UGC-DEB register shows no online MA entry for this university in 2025-26 or 2026-27.'

/** The closing sentence the MA "valid for jobs" FAQ has always ended with. */
export const MA_CONFIRM_IN_WRITING_LINE = 'Confirm in writing that the degree meets the recognition your employer asks for.'

/** "Is this MA valid for jobs?" on a gated MA subject page (subject or whole university gated). */
export const MA_GATED_VALIDITY_ANSWER = `${MA_SUBJECT_NOT_DEB_ONLINE_LINE} ${MA_CONFIRM_IN_WRITING_LINE}`
