# Verify: mody-university-online (Mody University of Science and Technology (online)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:9985-10086` (examMode `:9997`, feeMin/feeMax `:10000-10001`, eligibility `:10003`, BCA block `:10031-10040`). No `officialUrl`, no profile JSON.
**Page affected:** https://edifyedu.in/universities/mody-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://www.modyuniversity.ac.in/ answers with a Sucuri CloudProxy JavaScript challenge (HTTP 307, "Javascript is required"): bot check, not bypassed. https://online.modyuniversity.ac.in/robots.txt disallows ClaudeBot. A web search returned only aggregators (not used). **BLOCKED.**
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** No official page readable. Our fee range and the 6 specialisations have no official source we could reach; the specs are the shared template list.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | www: Sucuri JS challenge; online subdomain: robots.txt disallows ClaudeBot | https://online.modyuniversity.ac.in/robots.txt | 2026-12-02 | BLOCKED | No officialUrl | MATCH (nothing claimed) |
| 2 | Fee | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-02 | BLOCKED | `:10033` fees '₹45K – ₹108K' | UNCLEAR |
| 3 | Specs, eligibility, exam mode, curriculum | Not read (blocked) | https://www.modyuniversity.ac.in/ | 2026-12-02 | BLOCKED | `:10032` six template specs; `:10003` '50% in graduation'; `:9997` 'Online' | UNCLEAR |
| 4 | UGC-DEB | 2026-27 July Online(OL) row 11313; 2025-26 OL 3198. "BACHELOR OF COMPUTER APPLICATIONS"; no ODL BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:9996` 'UGC DEB' | MATCH |

**Counts:** MATCH 2 · UNCLEAR 2

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The six specs are identical to CSJMU, MATS and SAGE; CSJMU's official list has none of them. The DEB row grants a plain BCA.
- "50% in graduation" cannot be a BCA entry rule; it is the record-level PG default.

## Questions
- Q-BCA04-3: Mody online BCA fee: our hub shows ₹45K – ₹108K with no source, and both Mody sites block automated reads; what is the official fee? https://online.modyuniversity.ac.in/
- Q-BCA04-4: Mody online BCA specs, eligibility, exam mode: we show the 6-item template specs and "50% in graduation"; please send the official BCA page or brochure. https://online.modyuniversity.ac.in/

## Resolution (2 Dec)

Method: robots.txt probed on every candidate Mody domain (rules apply per host). No bot check was bypassed.

| # | Fact | Resolved value | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Other official domains | online.modyuniversity.ac.in robots.txt disallows everything except the home page and application forms. www.modyuniversity.ac.in robots.txt allows ClaudeBot, but every HTML page (the home page and /fee-structure-set/) returns a Sucuri JavaScript challenge (HTTP 307): a bot check, not bypassed. Its XML sitemaps are readable and list no online or CDOE page. The only BCA course URL is a campus "B.C.A specialisation in Cyber Security (CyberDojo)", which was not used. mody.edu.in and onlinemodyuniversity.com do not resolve | https://www.modyuniversity.ac.in/sitemap_index.xml ; https://online.modyuniversity.ac.in/robots.txt | 2026-12-02 | BLOCKED | n/a | n/a |
| R2 | Fee | No readable official source | https://online.modyuniversity.ac.in/ | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `lib/data.ts:10033` '₹45K – ₹108K' | FIX (drop) |
| R3 | Eligibility | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:10003` '50% in graduation' | FIX (drop) |
| R4 | Specialisations | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:10032` six template specs | FIX (drop) |
| R5 | Exam mode | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:9997` 'Online' | FIX (drop) |

The Questions above (Q-BCA04-3, -4) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
