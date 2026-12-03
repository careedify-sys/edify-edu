# Verify: ignou-online (Indira Gandhi National Open University), online MCA

**Scope:** online MCA (MCAOL) only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:10301-10405` (officialUrl `:10306`, programFees.mca `:10308`, examMode `:10320`, eligibility `:10327`, MCA block `:10345-10354`); profile `data/university-profiles/ignou-online.json:49` programmes.MCA. No MCA hub content JSON.
**Official sources read today:** https://www.ignou.ac.in/schools/programme/MCAOL ; Samarth programme page https://ignouiop.samarth.edu.in/index.php/site/programme-detail?id=b26308ec9b66530c44665ba28494b6ccd636c063cb7a42ce648141a5d768d3d51670 ; programme guide https://www.ignou.ac.in/viewFile/SOCIS/programmeguide/MCAOL-July-2024.pdf (plain GET via scraping-env polite_get, robots obeyed).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked. nirfindia.org not needed.
**Headline:** The two official IGNOU pages print different per-semester fees (Rs 12,700 vs Rs 13,000). Our ₹50,800 is 4 x ₹12,700, a sum IGNOU does not print. Our three MCA specialisations do not exist, and our eligibility is the MBA rule.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "MCAOL: Master of Computer Applications(Online)" on ignou.ac.in; Samarth admission page for MCAOL | https://www.ignou.ac.in/schools/programme/MCAOL | 2026-12-03 | FOUND | profile `:49` pageUrl = Samarth page | MATCH |
| 2 | Fee (ignou.ac.in) | National students "INR(Rs.): 12,700.00/- for Per Semester"; "Exam Fees is not included in Fee Structure" | https://www.ignou.ac.in/schools/programme/MCAOL | 2026-12-03 | FOUND | `:10347` '₹50,800'; `:10308` programFees.mca 50800 | DIFFERS |
| 3 | Fee (Samarth) | "Rs.13000/- per semester Plus Registration Fee & Development Fee as applicable" | Samarth URL above | 2026-12-03 | FOUND | same | DIFFERS (conflicts with row 2) |
| 4 | Bridge-course fee | Samarth: Category-2 students pay "an additional amount of Rs. 2000/-". ignou.ac.in: bridge fee "as per" CRCS | both URLs above | 2026-12-03 | FOUND | Not shown | NOT PUBLISHED as one figure (conflict; decision: do not print) |
| 5 | International fee | SAARC Rs 21,000 per semester; non-SAARC US$1,300 per semester | https://www.ignou.ac.in/schools/programme/MCAOL | 2026-12-03 | FOUND | Not shown | MISSING ON OUR SITE (optional) |
| 6 | Duration | "Minimum Duration: 24 Months and Maximum Duration: 48 Months" | https://www.ignou.ac.in/schools/programme/MCAOL | 2026-12-03 | FOUND | `:10348` '2 Yrs' | MATCH (maximum missing on our site) |
| 7 | Eligibility | BCA / BE CSE or equivalent; OR B.Sc./B.Com./B.A. with Mathematics at 10+2 or graduation, plus bridge courses MCS-201, MCS-208. "WITHOUT Mathematics ... not eligible". No minimum % printed | https://www.ignou.ac.in/schools/programme/MCAOL | 2026-12-03 | FOUND | `:10327` "Bachelor's degree of minimum 3 years with at least 50% marks (45% for reserved category)" (MBA rule; MCA block has no own eligibility); profile `:49` matches official | DIFFERS (MBA-style rule) |
| 8 | Specialisations | None. Samarth: "Specialisation: Computer Applications" (the programme itself) | Samarth URL above | 2026-12-03 | FOUND | `:10346` 'Software Development', 'Computer Applications', 'IT Management' | DIFFERS (2 of 3 not offered) |
| 9 | Curriculum | 22 courses, 80 credits; Sem 1-4 lists with codes and credits (see JSON); Sem 4 MCSP-232 Project 12 credits | https://www.ignou.ac.in/schools/programme/MCAOL ; programme guide p.67 | 2026-12-03 | FOUND | profile `:49` curriculum summary only | MISSING ON OUR SITE |
| 10 | Project | MCSP-232 Project, 12 credits, Semester 4 | Samarth URL above | 2026-12-03 | FOUND | `:10352` 'Industry project / practical work' | MATCH for project; "industry" NOT PUBLISHED |
| 11 | Learning method | Online theory counselling; recorded video of counselling sessions; compulsory online practical counselling | programme guide (section 2) | 2026-12-03 | FOUND | Not shown | MISSING ON OUR SITE |
| 12 | Assessment | Assignments 30% (viva-voce compulsory) and term-end examination 70% | programme guide p.67 | 2026-12-03 | FOUND | profile examMode "Assignments plus term-end examination" | MATCH |
| 13 | Exam mode | Guide only says see "Announcements section in the online portal"; no mode stated | programme guide section 5.4 | 2026-12-03 | NOT FOUND | `:10320` 'Online' | NOT PUBLISHED (decision: drop "Online" on MCA pages) |
| 14 | Career support | Careers listed (Software Developer, Programmer Analyst, DBA, etc.); no placement service stated | https://www.ignou.ac.in/schools/programme/MCAOL | 2026-12-03 | FOUND | `:10351` topCompanies TCS, Infosys, Wipro, HCL, Tech Mahindra, Cognizant, Capgemini | NOT PUBLISHED for employers (decision: drop the line) |
| 15 | UGC-DEB 2026-27 | Row 13873: 2026-27, July, Online(OL), Master of Computer Applications. Also 2025-26 OL row 406; ODL rows 13908, 1286 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 16 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:10316` 'A++' | not checked |

**Counts:** MATCH 5 · DIFFERS 4 · MISSING ON OUR SITE 3 · NOT PUBLISHED 3 · UNCLEAR 0 (plus 1 not checked)

## Notes
- ₹50,800 equals four semesters at ₹12,700. IGNOU prints no MCA all-semester total (unlike BCA, where it prints "All Sem Rs. 49,800/-").
- The July 2024 guide names three bridge courses (BCS-012, MCS-201, MCS-208); today's eligibility text names two. Only the two current ones are recorded.
- Total credits 80 appear in the guide and match the Samarth credit table.

## Decisions (no questions for Rishi)
- Fee: two official per-semester figures conflict (₹12,700 vs ₹13,000). Do not print any MCA fee. Remove `programFees.mca` 50800 and `MCA.fees '₹50,800'` through the existing suppression path (show "Not published" / counsellor block). If a fee gate blocks removal, suppress display and log it; never edit the gate.
- Specialisations: remove 'Software Development' and 'IT Management'. 301 /universities/ignou-online/mca/software-development and /mca/it-management to /universities/ignou-online/mca via lib/redirects.json or the edge rule. Keep 'Computer Applications' (the name Samarth prints).
- Eligibility: MCA pages must stop falling back to the MBA rule. Add programDetails.MCA.eligibility from row 7 (maths at 10+2 or graduation; BCA/BE CSE route; bridge courses; no % floor).
- Exam mode: not published for MCAOL. Drop "Online" on MCA pages (R1 analogue); print the 30/70 assignment and term-end split instead.
- topCompanies: drop. Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
