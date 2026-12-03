// lib/seo/ma-factfix-head-pins.ts
//
// Title pins for the MA fact fixes (2026-12-03, FIX-LOG "MA fact fixes"). The MA
// verify sheets (audits/verify/<id>-online-ma-2026-12.md) replaced placeholder MA
// fees with the printed figure and its period in lib/data.ts. Titles are derived
// from the fee and titles are frozen, so each path below keeps its exact title from
// the 7f33ed04 head while the body and the meta description follow the data.
// Same mechanism as lib/seo/bca-factfix-head-pins.ts (applyHeadPin).
//
// Titles only: descriptions are never pinned (BCA final pre-merge QA B1).
// Not pinned on purpose: the 21 IGNOU MA titles (hub and 20 subject pages) that
// printed "₹18,000". No IGNOU MA subject costs that: per-year fees differ by subject
// (audits/verify/ignou-online-online-ma-2026-12.md). As for the BCA B2 titles, a wrong
// figure may not print, so those titles take the template's no-fee form. Remove a
// path to let its title follow the data again.

import type { HeadPin } from './c04-head-pins'

export const MA_FACTFIX_HEAD_PINS: Readonly<Record<string, HeadPin>> = {
  "/universities/university-of-jammu-online/ma": {
    title: "University of Jammu Online MA 2026 | edifyedu.in",
  },
  "/universities/banasthali-vidyapith-online/ma": {
    title: "Banasthali Vidyapith Online MA 2026 | edifyedu.in",
  },
  "/universities/bangalore-university-online/ma": {
    title: "Bangalore University Online MA 2026 | edifyedu.in",
  },
  "/universities/maharshi-dayanand-university-online/ma": {
    title: "MDU Rohtak Online MA 2026: NAAC A+ [Review] | edifyedu.in",
  },
  "/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma": {
    title: "MJPRU Online MA 2026: NAAC A++ [Review] | edifyedu.in",
  },
  "/universities/meenakshi-academy-higher-education-online/ma": {
    title: "MAHER Online Online MA 2026: NAAC A+ [Review] | edifyedu.in",
  },
  "/universities/university-of-calicut-online/ma": {
    title: "Calicut University Online MA 2026 | edifyedu.in",
  },
  "/universities/dr-br-ambedkar-university-online/ma": {
    title: "DBRAU Online MA 2026 | edifyedu.in",
  },
  "/universities/sri-venkateswara-university-online/ma": {
    title: "SV University Online MA 2026 | edifyedu.in",
  },
  "/universities/central-university-tamil-nadu-online/ma": {
    title: "CUTN Online MA 2026: UGC-DEB Entitled [Review] | edifyedu.in",
  },
  "/universities/dr-br-ambedkar-open-university-online/ma": {
    title: "BRAOU Online MA 2026 | edifyedu.in",
  },
  "/universities/maharshi-dayanand-university-online/ma/english": {
    title: "MDU Rohtak MA English 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/maharshi-dayanand-university-online/ma/sociology": {
    title: "MDU Rohtak MA Sociology 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/maharshi-dayanand-university-online/ma/economics": {
    title: "MDU Rohtak MA Economics 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/maharshi-dayanand-university-online/ma/history": {
    title: "MDU Rohtak MA History 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma/english": {
    title: "MJPRU MA English 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma/sociology": {
    title: "MJPRU MA Sociology 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma/psychology": {
    title: "MJPRU MA Psychology 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma/economics": {
    title: "MJPRU MA Economics 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/mahatma-jyotiba-phule-rohilkhand-university-online/ma/history": {
    title: "MJPRU MA History 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/meenakshi-academy-higher-education-online/ma/english": {
    title: "MAHER Online MA English 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/meenakshi-academy-higher-education-online/ma/history": {
    title: "MAHER Online MA History 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/dr-br-ambedkar-university-online/ma/sociology": {
    title: "DBRAU MA Sociology 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/sri-venkateswara-university-online/ma/economics": {
    title: "SV University MA Economics 2026 | edifyedu.in",
  },
  "/universities/sri-venkateswara-university-online/ma/english": {
    title: "SV University MA English 2026 | edifyedu.in",
  },
  "/universities/central-university-tamil-nadu-online/ma/hindi": {
    title: "CUTN MA Hindi 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/central-university-tamil-nadu-online/ma/english": {
    title: "CUTN MA English 2026: UGC-DEB Approved | edifyedu.in",
  },
  "/universities/dr-br-ambedkar-open-university-online/ma/telugu": {
    title: "BRAOU MA Telugu 2026: UGC-DEB Approved | edifyedu.in",
  },
  // MA content QA F1 (3 Dec 2026): these 5 IGNOU pages are gated (no online DEB row), so the
  // no-fee fallback "UGC-DEB Approved" would be a false claim. Neutral titles instead.
  "/universities/ignou-online/ma/open-learning": {
    title: "IGNOU MA Open Learning 2026 | edifyedu.in",
  },
  "/universities/ignou-online/ma/peace-studies": {
    title: "IGNOU MA Peace Studies 2026 | edifyedu.in",
  },
  "/universities/ignou-online/ma/media": {
    title: "IGNOU MA Media 2026 | edifyedu.in",
  },
  "/universities/ignou-online/ma/social-work": {
    title: "IGNOU MA Social Work 2026 | edifyedu.in",
  },
  "/universities/ignou-online/ma/social-welfare": {
    title: "IGNOU MA Social Welfare 2026 | edifyedu.in",
  },
}
