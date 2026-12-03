# MCA guides copy QA, chunk m03 (2026-12-03)

Writer: MCA guide writer (m03). Source: `audits/verify/mca/_chunk-m03.md`, the per-university sheets `audits/verify/{id}-online-mca-2026-12.md` and `audits/verify/mca/{id}.json`. Only FOUND rows were used, each cited by its official URL.

## Files written
`data/mca-guides/`: maharishi-markandeshwar-university-online, manav-rachna-online, mangalayatan-university-online, manipal-academy-higher-education-online, manipal-university-jaipur-online, marwadi-university-online, noida-international-university-online, parul-university-online.
Skipped as the chunk instructs: mats, mody, sastra, savitribai-phule-pune (not guide-ready).

## Gate
`npx tsx scripts/check-mca-guides.mjs`: self-test passes. All 8 m03 files have 0 problems and 0 warnings. The full run still exits 1, because of `upes-online.json` (another chunk's file: careers.text "top/best wording"). I left that file alone.
Fixed along the way: in MMU eligibility, "B.Sc. (Computer Science)" counted as a sentence break, which took the paragraph past 4 sentences. I reworded it as "B.Sc in Computer Science". The fit basis error went away with that fix.

## Decisions and dropped facts
- No fee, salary, employer, placement %, rank, NAAC/NIRF/UGC/DEB or urgency text appears in any guide. Excluded on purpose: MMU's NIRF and placement marketing, MUJ's "85% seats filled", Parul's generic employer FAQ.
- Manav Rachna: no semester lists, because the page/brochure and the July 2026 scheme conflict (R8). The structure section uses only the scheme's 80-credit minimum, Internship I, and the choice in semester 4 between a project and Internship II (no conflict). The overview gives no specialisation count, because the brochure says 3 + General and the page shows Cloud & IoT as a fourth. All five are listed, and Cloud & IoT is cited to its own live page. Learning items (weekend lectures, LMS, Microsoft certification, Data Intelligence/Cyber Security certificates) were re-read on the page today with a plain GET.
- Parul: eligibility gives only the agreed part, "bachelor's, 50% (45% reserved)". The maths condition is in conflict, so the guide neither prints it nor says that no maths is needed. `anyDisciplineAsPrinted: true`.
- Marwadi: any-discipline rule with 50% (45% reserved), exactly as printed; `anyDisciplineAsPrinted: true`. The brochure's "three-year Undergraduate" typo is not used.
- MAHE: Data Science is left out (the university does not offer it). Cloud Computing and Full Stack Development are not in `programDetails.MCA.specs`, so they are flagged `notOnSite` (text only) until a site engineer adds them. AI & ML maps to `artificial-intelligence-and-machine-learning` and Cybersecurity maps to `cybersecurity`.
- NIU: the "Data Science" track appears as "AI & Data Science" with `specSlug: "data-science"`. AI & ML maps to `artificial-intelligence-machine-learning` and Cyber Security maps to `cybersecurity`. The careers section has no support items (NOT FOUND), and the text says the page describes no career service.
- MUJ: Cyber Security maps to `cybersecurity`, AI & ML maps to `artificial-intelligence-machine-learning`, and Next-Gen maps to `comprehensive-emerging-technologies`.
- Mangalayatan: dropped "from an accredited university" (it trips the accreditation word rule). The rest of the rule is unchanged. The page does not print the internship, and faculty notes were omitted.
- MMU: bridge-course subject names are left out (they came from a two-column PDF table, and the semester placement is uncertain). Semester 4 shows its two printed routes, each labelled Route A or Route B.
- Course codes (Mangalayatan) and trailing "Lab." periods (MMU) were removed from subject names. The names themselves are verbatim.
- Exam mode is printed only where the sheet records an official statement (all 8).
- Duration in every file is 2 years / 24 months, 4 semesters, which matches lib/data.ts "2 Yrs".

## Humanizer pass
I ran humanizer:humanizer on all the prose and changed no facts. Fixes: removed the false "from X to Y" ranges in the MMU, Manav Rachna and MUJ overviews; varied the repeated careers line ("points you toward one of the roles below") across MAHE, MUJ, Manav Rachna and Parul; replaced an unnatural NIU FAQ ("What happened to Data Science") with "Which tracks does it offer"; made the MAHE fit bullet say only "work experience", not "work in IT". No em or en dashes remain (grep count 0 in all 8 files).
