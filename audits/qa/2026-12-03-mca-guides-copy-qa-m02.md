# MCA guides copy QA, chunk m02 (2026-12-03)

Files: data/mca-guides/{guru-kashi-university-online, guru-nanak-dev-university-online, hindustan-institute-technology-online, jain-university-online, jaipur-national-university-online, jamia-hamdard-online, kl-university-online, kurukshetra-university-online, lovely-professional-university-online}.json
Sources: the verify sheets audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json only. FOUND rows only; every source URL is copied from the sheet.
Skipped: integral-university-online (no MCA hub, content freeze), karnataka-state-open-university-online and madurai-kamaraj-university-online (not guide-ready).

## Gate
`npx tsx scripts/check-mca-guides.mjs`: self-test passes; all 9 m02 files have 0 problems and 0 warnings (run total: 48 files clean).
notOnSite: JAIN "Computer Science and Information Technology", "Generative and Agentic AI".

## Per file: what was left out and why
- guru-kashi: no fee (rule), no credit total (sheet conflict 89 vs 87), no exam mode, no learning, no internship (NOT PUBLISHED). No career support stated; roles only.
- guru-nanak-dev: no fee (NOT FOUND), "85% Placement Rate" and other counters not recorded. Exam mode printed (AI-proctored online, sourced).
- hindustan: no fee or exam fee (rule), no exam mode (NOT PUBLISHED for online MCA). Spec rows carry no description (the sheet records no spec text).
- jain: no fee (rule), no exam mode (NOT PUBLISHED), no salary range, no outside certifications line. Eligibility is JAIN's own any-stream rule, flagged anyDisciplineAsPrinted. General left out of the guide list (decision: JAIN prints no General track; the lib spec stays under the keep-General rule). IoT, Full Stack, Blockchain not listed (sheet removes them). Official tracks mapped to current lib slugs: Cyber Security and AI -> cybersecurity, Data Science and AI -> data-science, Cloud and DevOps -> cloud-computing. If site-engineer renames these lib specs, these specSlugs must follow.
- jaipur-national: no fee, no exam mode, no learning, no career support (NOT FOUND). The OMSM-coded M.Sc. Mathematics courses are excluded, as the sheet decides. officialDomains: jnujaipur.ac.in (in the sheet).
- jamia-hamdard: no fee and no eligibility (official sources conflict). No learning, no career support (NOT FOUND). Exam mode from prospectus p.70.
- kl: no fee (rule), no eligibility (box vs FAQ conflict). Semester 2 is left out of the syllabus: its official subject "Comprehensive Software Engineering" trips the house-style filler-word gate, and a verbatim list cannot rename it. Dual-degree highlight not used (no detail).
- kurukshetra: no fee (rule), no PayScale salary, no "100+ / 10+" counters. Syllabus is semester 1 only (tabs 2-4 not readable). Eligibility flagged anyDisciplineAsPrinted (printed rule names no subject). officialDomains: kukonline.ac.in.
- lovely: no fee (rule). Cloud Computing not listed as a spec (sheet removes it; it is a semester-2 core course). Spec rows carry no description (the sheet records track names only).

## Humanizer pass
Removed false ranges ("from X to Y") in the JAIN, LPU and Jaipur National overviews. Dropped a negative parallelism (Jaipur National "not a classroom") and an unsourced comparative ("which few online MCAs offer", LPU). Removed Hindustan's three identical spec descriptions, simplified a metaphor in the Hindustan overview, and corrected the Guru Kashi maths fit line to the printed rule (10+2 or graduation). Took a process note out of the Kurukshetra structure text. JAIN careers "fits best" changed to "suits you" (top/best gate). No facts changed. No em or en dashes.

## Incident
data/mca-guides/jain-university-online.json disappeared from disk mid-session, after it was written and before the first gate run (another process, not this writer). It was re-written from the same content and passes the gate.
