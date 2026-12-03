# MCA fact decisions (3 Dec 2026)

Rishi's rule from 2 Dec: no questions for him. Every MCA fact comes from the official university site or the UGC-DEB register and is applied here.

These rules settle every open MCA row from chunks m00 to m05. Each value comes from audits/verify/*-online-mca-2026-12.md and audits/verify/mca/*.json. The chunk summaries at audits/verify/mca/_chunk-m0[0-5].md list each fix with file:line. The UGC-DEB register (https://deb.ugc.ac.in/Home/HEI_Prog_List) was fetched on 3 Dec 2026, and every university was searched by name fragment across the full register, because the register spells names differently, for example "Dayanand", "ManavRachna", "Sikkim- Manipal" and "Visveswaraiah".

The BCA rules R1 to R14 (audits/bca-decisions-2026-12-02.md) apply to MCA as well. The MCA-specific readings follow.

## Standing rules
- **M1 Exam mode.** An MCA page prints an exam mode only when an official source states it for the MCA, or for all the university's online programmes, as recorded in the guide or the sourced profile exam mode. Otherwise it prints the neutral examUnknownLine.
  - Universities that lose "Online" because nothing backs it: BAOU, Graphic Era, GGU, Ganpat, IGNOU, SRM, DBRAU, SVU, Silver Oak, Srinivas, St Aloysius, Sri Siddhartha, Guru Kashi, Hindustan, JAIN, Jaipur National, Sharda, Shoolini, Mysore, Shobhit, SMU, VTU, SPPU, MATS and Mody.
  - CSJMU holds offline end-semester exams. Print that, sourced to its PPR.
- **M2 Small-university fees.**
  - Print the fee in the form the university publishes it: total, per year or per semester, never a sum we worked out. Use the existing per-period mechanism, and leave every fee gate as it is.
  - Where no official figure exists, or two official figures conflict, the unsourced figure stops printing on MCA pages through an existing suppression path.
- **M3 Major-university fees.** Never change them. Each difference from the portal is recorded in FIX-LOG as a note: Amity, Chandigarh, Bharati Vidyapeeth, Andhra, Galgotias, GLA, Graphic Era, JAIN, KL, LPU, Manav Rachna, Parul, Sharda, Shoolini, SMU, UPES, Vignan, VIT, Yenepoya and SRM IST.
- **M4 Specialisations.**
  - A specialisation the official MCA page does not offer is removed from programDetails.MCA.specs, majors included, because specs are not a fee fix. Its URL gets a 301 to the MCA hub through lib/data/redirects.json or the edge rule, never a route redirect().
  - "General" is never removed. This standing site rule outranks R4, so JAIN keeps General, and its guide does not claim a General track.
  - A label-only rename keeps the URL.
  - Content freeze: an official specialisation missing from our list appears only as guide text marked notOnSite.
- **M5 Template lines with no source.** These lines are hidden on MCA pages, as the BCA P0 cleanup did for BCA:
  - topCompanies and Top Hiring Companies;
  - MBA roles, forWho and careerOutcome;
  - "Industry project and virtual internship";
  - "recognised for corporate hiring";
  - the live-session, capstone and mobile-app lines;
  - FeeBreakdown's unsourced EMI and study-material lines.
  Where the university prints its own project or internship fact, the guide states it, sourced.
- **M6 Online status.** The register's mode column is the authority.
  - Gated as mode-unverified, meaning noindex, no approval claim, and a status line saying the register lists no online MCA for 2026-27:
    - sri-siddhartha-academy-online: no MCA row in any year or mode;
    - shobhit-university-online: no Online(OL) MCA row for 2026-27; the last online row is 2025-26 (Sr No 4078, listed as "Shobit"). Corrected 2026-12-03 (QA R2-F2): the first reading missed the "Shobit" spelling and gave row 7334, 2024-25. The gate stands, because the 2026-27 rows are ODL only.
  - Anna, KSOU and Madurai Kamaraj are ODL-only, and Mumbai has no MCA hub to gate. All of them leave the /programs/mca count and ItemList, together with every other university whose MCA hub returns 404: Andhra, CUHP and Integral.
- **M7 Eligibility.** MCA pages print the university's own MCA rule: the degree, the maths requirement or bridge course, the minimum percentage and any reserved-category relaxation. They never print the MBA rule ("graduation with 50% in any discipline", or an MBA entrance test). Where official rules conflict (Jamia, KL, CHARUSAT, Assam Don Bosco, Parul's maths rule) or no rule is published (Mohan Babu, Srinivas, St Aloysius, Centurion, SPPU, MATS, Mody, Ganpat, SMU, VTU, Shobhit), the page prints the neutral MCA line.
- **M8 Conflicting official figures are not printed.**
  - Fees: IGNOU, Jamia, GGU totals, SPPU and Parul's lump sum.
  - Credits: DSU, Yenepoya and Mohan Babu.
  - Live versus recorded classes: Yenepoya and SVU.
  - Semester lists: Manav Rachna.
- **M9 Blocked or unpublished.** When no official source can be read, no guide is written and the unsourced site values fall under M2, M5 and M7. This covers Ganpat, Srinivas, MATS, Mody, SASTRA, Shobhit, SMU, VTU and Crescent (site down, HTTP 500). The status of onlinemanipal.com for MAHE and MUJ is recorded in their sheets.
- **M10 Hub content JSONs.** False lines in lib/data/page-content/{id}-mca.json are corrected to the official fact:
  - "no fee published" where a fee is printed (Graphic Era, Guru Kashi, Hindustan, Jaipur National, DBRAU, SVU, Swami Rama, St Aloysius, Sri Siddhartha, Mysore);
  - "newly recognised" for Mohan Babu, which has a 2025-26 online row (2613);
  - "no named specialisation" for St Aloysius;
  - CSJMU's "fully online / no on-campus" lines;
  - Mody's all-caps name;
  - Crescent's truncated name;
  - the unsourced "four semesters" lines for MATS and Mody;
  - Sri Siddhartha's "appears in" register claim.
  Never add JSON for a hub that has none, because that flips indexing.
- **M11 Legacy lib/content.ts MCA rows.** Meta descriptions that carry fee figures no longer override the gated, code-built description on MCA pages. Titles stay unchanged. Unsourced MCA syllabus lists are hidden wherever a sourced guide syllabus exists, and otherwise suppressed where the sheet shows them wrong. NAAC grades in highlights that contradict lib/data.ts are noted for the Supabase cross-check, not changed here.
- **M12 Hubs that do not exist.** Andhra, CUHP and Integral publish an online MCA, but we have no MCA hub for them. Content freeze: no new hub until 9 Jan 2027. Each is noted in FIX-LOG as a post-freeze candidate.
- **M13 NAAC flags.** These are for the Supabase cross-check and are not changed here:
  - VTU: B+ on our site, below B++;
  - SPPU: A+ on the portal against our A++;
  - Assam Don Bosco and Bharati Vidyapeeth: highlight grades that contradict lib/data.ts.
- **M14 GLS.** The official site carries injected spam ("replica watches"). Facts were read from the programme pages, and the site is never linked.
- **M15 Titles.** Titles are frozen. Only the titles below change, each because the old title states a fact the sources do not support. This follows the BCA B2 precedent (no fee we summed ourselves in a title). Corrected 3 Dec 2026 to the measured numbers (fact-fix QA F5); the first version of this entry said 9 GLS/SGT titles and 3 /programs/mca titles, which was an estimate, not a measurement.
  - **4 GLS and SGT MCA titles drop a fee.** GLS ₹1,60,000 was our own sum (4 x ₹40,000), and SGT ₹98,000 has no source. Measured: the merge build head diff (scratchpad headdiff-merge.txt) shows 4 title changes, all on statically prerendered pages: the GLS hub, GLS /mca/general, the SGT hub and SGT /mca/data-science. A generateMetadata run over every GLS and SGT MCA path, including the spec pages that render on request (SGT AI & ML, Cyber Security, Blockchain Technology), finds no other title change: those titles never carried the fee.
  - **/programs/mca titles that carry a university count:** Data Science 17 to 13 and Data Analytics 2 to 1 (corrected spec data). Pinning them would print a false count. /programs/mca/devops and /programs/mca/software-development no longer resolve to a specialisation and 308 to /programs/mca, so their old titles are never served.
  - **QA F2 count (3 Dec 2026):** /programs/mca/data-science now counts only the universities the page lists, which leaves out the mode-unverified Shobhit (M6). Against HEAD cd3a29b8, where the Sharda revert (QA F3) had brought the count back to 14, the title goes from "14 UGC-DEB Universities" to "13 UGC-DEB Universities". The old 14 was false: it counted Shobhit, which the register does not list for an online MCA in 2026-27. Against the merge build the title text is unchanged (13), because Sharda's relabel had removed it from the count there. No other /programs/mca title changes: the other spec pages where Shobhit appears (Cloud Computing, Cyber Security, Full Stack Development) take their title from lib/content.ts, which prints no count. "AI & Machine Learning", offered only by Shobhit, no longer resolves as a /programs/mca specialisation. Its URL /programs/mca/ai--machine-learning already redirected to /programs/mca through the middleware double-dash rule, before and after this change, and was never in valid-urls or a sitemap, so no served title changes.
  Every other renamed spec page keeps its title through lib/seo/mca-factfix-head-pins.ts (titles only, never descriptions).
  - **Sri Siddhartha profile (final pre-merge QA F3, 3 Dec 2026).** /universities/sri-siddhartha-academy-online goes from "Sri Siddhartha Online 2026: Courses, UGC-DEB Entitled" to "Sri Siddhartha Online 2026: Courses | edifyedu.in". Its only programme is the MCA, and the UGC-DEB register (https://deb.ugc.ac.in/Home/HEI_Prog_List, checked 2026-12-03) has no MCA row for it in any year or mode (M6), so "UGC-DEB Entitled" had nothing behind it. The rule is lib/seo/meta-deb-sentence.ts profileOnlyMcaModeGated: only a university whose every programme is a mode-gated MCA, and only when it has no NAAC grade. Shobhit's profile title prints "NAAC A" and no DEB claim, so it is unchanged.
