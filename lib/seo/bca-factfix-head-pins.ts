// lib/seo/bca-factfix-head-pins.ts
//
// Title pins for the BCA fact fixes (2026-12-02, FIX-LOG "BCA fact fixes A+B+C").
// The verify sheets of that day removed unoffered BCA specialisations, added
// sourced BCA fees and suppressed unsourced ones in lib/data.ts. Titles are
// derived from those fields and titles are frozen, so each path below keeps its
// exact title from the 840bb450 build while the page body shows the corrected
// facts. Same mechanism as C04 (lib/seo/c04-head-pins.ts, applyHeadPin).
//
// Titles only (BCA final pre-merge QA B1, 2026-12-03). The freeze covers titles,
// not meta descriptions, so descriptions follow the current template: sourced
// spec counts, the hub template audit's "Fee on request" wording and the DEB and
// mode gate. Description pins here had brought back "Fee structure verified by
// our counsellor", stale spec counts and an approval claim on gated hubs.
//
// Not pinned on purpose (QA B2): the MATS hub, ai-ml and data-science titles
// (₹90,000 was our own 3 x ₹30,000) and the SPPU hub and /bca/general titles
// (₹1,31,160 was our own 3 x ₹43,720). A fee figure we worked out may not
// print, so those titles fall back to the template. Remove a path to let its
// title follow the data again.

import type { HeadPin } from './c04-head-pins'

export const BCA_FACTFIX_HEAD_PINS: Readonly<Record<string, HeadPin>> = {
  "/universities/assam-don-bosco-university-online/bca": {
    title: "Assam Don Bosco Univ Online BCA 2026 | edifyedu.in",
  },
  "/universities/charusat-university-online/bca": {
    title: "CHARUSAT Online BCA 2026: NAAC A+ [Review] | edifyedu.in",
  },
  "/universities/dr-babasaheb-ambedkar-open-university-online/bca": {
    title: "BAOU Ahmedabad Online BCA 2026 | edifyedu.in",
  },
  "/universities/dr-br-ambedkar-university-online/bca": {
    title: "DBRAU Online BCA 2026 | edifyedu.in",
  },
  "/universities/dr-br-ambedkar-university-online/bca/general": {
    title: "DBRAU BCA General 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/gujarat-university-online/bca": {
    title: "Gujarat University Online BCA 2026 | edifyedu.in",
  },
  "/universities/guru-ghasidas-vishwavidyalaya-online/bca": {
    title: "Guru Ghasidas Univ Online BCA 2026 | edifyedu.in",
  },
  "/universities/jamia-hamdard-online/bca": {
    title: "Jamia Hamdard Online BCA 2026 | edifyedu.in",
  },
  "/universities/mangalayatan-university-online/bca": {
    title: "Mangalayatan Univ Online BCA 2026 | edifyedu.in",
  },
  "/universities/mangalayatan-university-online/bca/general": {
    title: "Mangalayatan Univ BCA General 2026 | edifyedu.in",
  },
  "/universities/shobhit-university-online/bca": {
    title: "Shobhit University Online BCA 2026 | edifyedu.in",
  },
  "/universities/srm-university-sikkim-online/bca": {
    title: "SRM Sikkim Online BCA 2026: NAAC A+ [Review] | edifyedu.in",
  },
  "/universities/srm-university-sikkim-online/bca/data-science": {
    title: "SRM Sikkim BCA Data Science 2026 | edifyedu.in",
  },
  "/universities/swami-rama-himalayan-university-online/bca": {
    title: "SRHU Online BCA 2026 | edifyedu.in",
  },
  "/universities/swami-rama-himalayan-university-online/bca/general": {
    title: "SRHU BCA General 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/university-of-mysore-online/bca": {
    title: "University of Mysore Online BCA 2026 | edifyedu.in",
  },
  "/universities/vivekananda-global-university-online/bca": {
    title: "Vivekananda Global Online BCA 2026 | edifyedu.in",
  },
  "/universities/vivekananda-global-university-online/bca/general": {
    title: "Vivekananda Global BCA General 2026 | edifyedu.in",
  },
  // New noindexed hub (BCA block added 2026-12-02 from the verify sheet).
  "/universities/hindustan-institute-technology-online/bca": {
    title: "Hindustan Institute Online BCA 2026 | edifyedu.in",
  },
}
