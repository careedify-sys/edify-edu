// lib/seo/mca-factfix-head-pins.ts
//
// Title pins for the MCA fact fixes (2026-12-03, FIX-LOG "MCA fact fixes").
// The verify sheets of that day renamed some MCA specialisations to the label
// the university prints (Sharda, UPES, VIT, Noida International) and removed
// unoffered ones. Spec-page titles are built from those labels and titles are
// frozen, so each path below keeps its exact title from the 8bf09b8b build
// while the page body shows the corrected label. Same mechanism as
// bca-factfix-head-pins.ts (applyHeadPin in lib/seo/c04-head-pins.ts).
//
// Titles only, as BCA final QA B1: descriptions follow the current template.
//
// Not pinned on purpose (BCA QA B2 precedent): the GLS and SGT MCA hub and spec
// titles. GLS printed Rs 1,60,000, our own 4 x Rs 40,000 per semester; SGT
// printed Rs 98,000, which has no source (its brochure prints Rs 1,41,000).
// A fee figure we worked out, or one with no source, may not stay in a title,
// so those titles fall back to the template (lib/seo/c05-head-freeze.ts
// MCA_HEAD_DERIVED_FEE).

import type { HeadPin } from './c04-head-pins'

export const MCA_FACTFIX_HEAD_PINS: Readonly<Record<string, HeadPin>> = {
  "/universities/upes-online/mca/cybersecurity": {
    title: "UPES MCA Cybersecurity 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/sharda-university-online/mca/data-science": {
    title: "Sharda University MCA Data Science 2026 | edifyedu.in",
  },
  "/universities/sharda-university-online/mca/artificial-intelligence-machine-learning": {
    title: "Sharda University MCA Artificial Intelligence | edifyedu.in",
  },
  "/universities/vit-university-online/mca/cybersecurity": {
    title: "VIT University MCA Cybersecurity 2026 | edifyedu.in",
  },
  "/universities/noida-international-university-online/mca/data-science": {
    title: "Noida International MCA Data Science 2026 | edifyedu.in",
  },
}
