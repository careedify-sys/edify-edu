# Verify: madurai-kamaraj-university-online (Madurai Kamaraj University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:8802-8883`; programs `:8825` lists MCA; **no programDetails.MCA block**; top-level examMode `:8813` 'Online', eligibility `:8819` '50% in graduation'.
**Official sources read today:** https://mkuniversityadmission.samarth.edu.in/index.php/site/programme (CDOE admission listing, Obscura `--obey-robots`). https://mkuniversity.ac.in/dde/ failed the TLS handshake (curl exit 35), as on 28 Nov.
**Regulators:** UGC-DEB register copy fetched 2026-12-03; full deb.csv searched by "Madurai", "Kamraj", "Kamaraj" and "COMPUTER APPLICATION". NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online MCA page | None found. CDOE listing has "Master of Computer Application(Computer Application)", mode not stated, status Closed | https://mkuniversityadmission.samarth.edu.in/index.php/site/programme | 2026-12-03 | NOT FOUND | MCA listed as online (`:8825`) | DIFFERS |
| 2 | Fee | None | same | 2026-12-03 | NOT FOUND | no MCA fee; top-level 75000-180000 placeholder | NOT PUBLISHED |
| 3 | Eligibility (CDOE MCA, mode not stated) | "any Under Graduate (UG) Degree with Mathematics at +2 Level" | same | 2026-12-03 | FOUND | `:8819` '50% in graduation' (top-level) | n/a (not an online MCA) |
| 4 | Exam mode | Not stated | same | 2026-12-03 | NOT FOUND | `:8813` 'Online' | NOT PUBLISHED (FIX: drop the line) |
| 5 | UGC-DEB 2026-27 | Row 12203: 2026-27, July, ODL, MCA. ODL 2776 (2025-26), 10055 (2024-25). Latest Online row 4850 (2021-22) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | MCA listed as online | DIFFERS (FIX: gate) |

**Counts:** MATCH 0 · DIFFERS 2 · MISSING ON OUR SITE 0 · NOT PUBLISHED 2 · UNCLEAR 0 (row 3 n/a)

## Decisions (no questions for Rishi)
- No Online(OL) MCA row for 2026-27 (ODL only; latest online row 2021-22). Non-major: gate the MCA hub and any MCA spec pages as mode-unverified (R6, same as the MKU BCA).
- No guide. The unsourced "Online" exam mode, '50% in graduation' and placeholder fee must not print on MCA pages.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
