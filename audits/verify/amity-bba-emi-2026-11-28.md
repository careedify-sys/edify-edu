# Amity University Online BBA: EMI and fee plans (verified 2026-11-28)

Source page: https://amityonline.com/bachelor-of-business-administration-online
(online.amity.edu does not answer. amityonline.com is the live official portal, per configs/unicrawl/amityonline.com.yaml.)

Method:
- unicrawl fresh run (`--full --no-pdfs --max-pages 3`), http and playwright tiers, 2026-11-28 05:29-05:31 UTC. Output in the session scratchpad, not committed.
- Plain HTTP GET of the same URL. robots.txt allows this path.
- The fee section and EMI text are **server-rendered**: they appear in the raw HTML, so a non-JS fetch sees them. They are not behind a form.
- The "Check EMI Options" link under the tile has `ENUM: EMI_RFI`, which means it opens an enquiry (RFI) form. I did not submit it. Anything behind that form (lender, processing fee, other tenures) is BLOCKED.
- Site values are in `lib/blog.ts`, the `amity-online-bba-review-2026` post and the Amity BBA fees post. The page URLs are under /blog/.

| # | Item | Official portal says (as printed) | Source URL | Checked | Status | Site shows (lib/blog.ts) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | EMI wording, hero tile | "Zero-Cost EMI Starting from ₹7,877/month" | https://amityonline.com/bachelor-of-business-administration-online | 2026-11-28 | FOUND | "Zero-cost EMI from Rs 7,877 per month" (l.27633) | MATCH |
| 2 | EMI wording, fee card label | "24 Months No-Cost EMI" | same | 2026-11-28 | FOUND | "24-month 0% EMI at ₹7,877/month" (l.36099) | MATCH |
| 3 | EMI wording, fee card sub-label | "0% Interest" | same | 2026-11-28 | FOUND | "0% EMI" | MATCH |
| 4 | EMI tenure | 24 months | same | 2026-11-28 | FOUND | 24 months | MATCH |
| 5 | EMI monthly figure | ₹7,877/month, shown beside a struck-through ₹8,292 (class `cutFee`) | same | 2026-11-28 | FOUND | ₹7,877; ₹8,292 described as base rate (l.36107) | MATCH |
| 6 | EMI plan effective fee | "Effective fee of Rs. 1,89,050" | same | 2026-11-28 | FOUND | ₹1,89,050 | MATCH |
| 7 | Scope of the EMI offer | Printed on the BBA page itself, in the BBA hero tile and the BBA fee table. So the offer is stated for the BBA, not just carried over from the MBA or the whole site. The MBA page prints its own figure: "Zero-Cost EMI option starting at ₹8,906 per month" | BBA page as above; https://amityonline.com/master-of-business-administration-online | 2026-11-28 | FOUND | BBA-specific | MATCH |
| 8 | Plan: One-Time Payment | Label "One-Time Payment"; ₹1,75,120 with ₹1,99,000 struck through; "Self Pay Benefits"; "Effective fee of Rs. 1,75,120" | BBA page | 2026-11-28 | FOUND | ₹1,75,120 one-time | MATCH |
| 9 | Plan: Annual Fee | Label "Annual Fee"; ₹63,020 with ₹66,333 struck through; "Self Pay Benefits"; "Effective fee of Rs. 189,050" (printed with that comma placement) | BBA page | 2026-11-28 | FOUND | ₹63,020/year, effective ₹1,89,050 | MATCH |
| 10 | Plan: Per Semester Fee | Label "Per Semester Fee"; ₹33,200; "Self Pay Benefits"; "Effective fee of Rs. 1,99,000" | BBA page | 2026-11-28 | FOUND | ₹33,200/sem, ₹1,99,000 | MATCH |
| 11 | ₹7,877 on the BBA page | Yes: the hero tile and the EMI card (2 visible instances) | BBA page | 2026-11-28 | FOUND | n/a | MATCH |
| 12 | ₹63,020 on the BBA page | Yes: the Annual Fee card | BBA page | 2026-11-28 | FOUND | n/a | MATCH |
| 13 | ₹1,89,050 on the BBA page | Yes: "Rs. 1,89,050" on the EMI card. The Annual card prints it as "Rs. 189,050" | BBA page | 2026-11-28 | FOUND | n/a | MATCH |
| 14 | Lender, processing fee, other tenures | Not printed on the page. They sit behind the "Check EMI Options" enquiry form (EMI_RFI), which I did not submit | BBA page | 2026-11-28 | BLOCKED | l.36107 says the partner "may charge a small processing fee (typically 1-2%)" | Not verifiable from the portal. That sentence has no official source |
| 15 | Schema.org offer price | JSON-LD `offers.price` = 150000 INR. This does not match any visible fee card | BBA page (JSON-LD) | 2026-11-28 | FOUND | not used on site | Note only. The visible cards are authoritative |

Context printed on the same page: "Get 30% Scholarship on First Semester Fee. Early-Bird Scholarship Ends 30th November." This is a time-limited marketed percentage. It is recorded here for context only and must not be published.

No UNCLEAR rows. Nothing added to QUESTIONS-FOR-RISHI.md.
