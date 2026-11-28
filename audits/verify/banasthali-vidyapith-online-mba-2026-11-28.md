# Verify: banasthali-vidyapith-online (Banasthali Vidyapith), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8095-8174` (MBA block `:8159-8168`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/banasthali-vidyapith-online and https://edifyedu.in/universities/banasthali-vidyapith-online/mba
**Official sources read today:** banasthali.org refuses HTTPS connections; HTTP works and robots.txt allows all (only Googlebot has a rule). Pages: http://www.banasthali.org/banasthali/wcms/en/home/ , http://www.banasthali.org/banasthali/admissions/ , http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html , http://www.banasthali.org/admissions/onlineeducation.php . No separate online-programme domain was found; banasthali.in and banasthalionline.in do not resolve.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online page | No `officialUrl` | Online programmes sit on the main domain: Admissions > Higher Education > "Online Education", linked from the admissions page. No separate portal | http://www.banasthali.org/banasthali/admissions/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (note: http only today) |
| 2 | Who may enrol | Not shown; `forWho` (`:8115`) is generic | Application form heading: "Higher Education (Online/ Distance) Admission Application Form 2025-26" "(Only for women)" | http://www.banasthali.org/admissions/onlineeducation.php | 2026-11-28 | FOUND | MISSING ON OUR SITE (women-only is a material eligibility fact) |
| 3 | Fee | `:8161` MBA fees '₹90K – ₹200K'; `:8108-8109` feeMin 90000 / feeMax 200000 | MBA: "Rs. 1,39,000/- per annum and one time course admission fee of Rs. 10,000/-". No programme total printed | http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html | 2026-11-28 | FOUND | DIFFERS (site range does not match; the university prints a per-annum fee plus a one-time admission fee) |
| 4 | One-time fee | Not shown | One-time course admission fee Rs 10,000 | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:8110` emiFrom 3750 | Not published | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 6 | Duration | `:8162` '2 Years' | MBA "2 Years" | same | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:8111` '50% in graduation' | "A Bachelor's degree recognised by Association of Indian Universities with a minimum of 50% aggregate marks." Women only (row 2) | same | 2026-11-28 | FOUND | MATCH on 50% (add the women-only condition) |
| 8 | Exam mode | `:8105` examMode 'Online' | Not stated on the online-education page | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 9 | Specialisations | `:8160` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | None named for the online MBA | same | 2026-11-28 | NOT FOUND | UNCLEAR (7 specs have no source) |
| 10 | Admission window | Not shown | Apply page: "Online Admission Application is offline for the session 2025-26"; the online-education page says "(Admission closing soon)" | http://www.banasthali.org/admissions/onlineeducation.php | 2026-11-28 | FOUND | n/a (reference) |
| 11 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:8104`) | Register row 12360: 2026-27, July, Online(OL), Banasthali Vidyapith, "MASTER OF BUSINESS ADMINISTRATION", PG. 2025-26 Online row 77 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:8102` 'A++' | BANASTHALI VIDYAPITH, U-0389, cycle 3, CGPA 3.63, A++, declared 11-03-2020 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 318 | 2026-11-28 | FOUND | MATCH (declared 2020; still on the 14-08-2025 list) |
| 13 | NIRF University | `:8101` nirf 66; approvals 'NIRF #66 (University)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (no year on site) |
| 14 | City | `:8098` 'Jaipur' | NAAC address: P.O. Banasthali Vidyapith, Dist. Tonk, Rajasthan | naac.gov.in xlsx Sl 318 | 2026-11-28 | FOUND | DIFFERS (Tonk district, not Jaipur) |

**Counts:** FOUND 10 · NOT FOUND 3 · BLOCKED 1. Compare: MATCH 4 · DIFFERS 3 (rows 3, 5, 14) · MISSING ON OUR SITE 3 (rows 1, 2, 4) · UNCLEAR 3 · n/a 1.

## Questions

1. Banasthali's online MBA is for women only ("Only for women" on the application page) and costs "Rs. 1,39,000/- per annum" plus a one-time Rs 10,000 admission fee, with no programme total. Should the hub state the women-only condition and show the per-annum fee? (http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html)
2. No official page names online MBA specialisations. Should the hub show none until Banasthali publishes them?
