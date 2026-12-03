// lib/seo/c04-head-pins.ts
//
// Head pins (C04, 2026-11-28). The MBA verify sheets of that day removed
// placeholder fees and template specialisations from lib/data.ts (see the
// FIX-LOG entry "C04: MBA facts for 17 universities"). The titles and metas are
// derived from those fields, so the data fix alone would rewrite the head of
// the pages below. A title change, and a meta change on an indexed page, need
// Rishi's sign-off (QUESTIONS-FOR-RISHI.md C04-Q2, C04-Q5). Until then each path keeps
// its exact origin/main title and, where the page is indexed, its description,
// while the page body shows the corrected facts. Remove a path to let its head
// follow the data again. Values were copied from the origin/main (5ccbe37) build.

export interface HeadPin { title?: string; description?: string }

// BCA fact fixes (2026-12-02): same mechanism, separate list.
import { BCA_FACTFIX_HEAD_PINS } from './bca-factfix-head-pins'
import { MCA_FACTFIX_HEAD_PINS } from './mca-factfix-head-pins'
// MA fact fixes (2026-12-03): same mechanism, separate list.
import { MA_FACTFIX_HEAD_PINS } from './ma-factfix-head-pins'

export const C04_HEAD_PINS: Readonly<Record<string, HeadPin>> = {
  "/universities/arka-jain-university-online": {
    title: "Arka Jain University Online 2026: Courses, MBA ₹1,08,500",
    description: "ARKA JAIN University – JGI Online (arkajain.edu.in) online courses: MBA. MBA ₹1,08,500 fees. NAAC A. UGC-DEB approved. Based in Jamshedpur.",
  },
  "/universities/arka-jain-university-online/mba": {
    description: "Arka Jain University Online MBA 2026: ₹1,08,500 fees, 3+ specialisations, NAAC A. UGC-DEB approved. See honest review, syllabus and placement data.",
  },
  "/universities/arka-jain-university-online/mba/finance": {
    description: "Online MBA in Finance from Arka Jain University: ₹1,08,500 fees, eligibility, syllabus and admission 2026. NAAC A. UGC-DEB approved. Compare before you enrol.",
  },
  "/universities/arka-jain-university-online/mba/hr-management": {
    description: "Online MBA in Human Resource Management from Arka Jain University: ₹1,08,500 fees, eligibility, syllabus and admission 2026. NAAC A. UGC-DEB approved.",
  },
  "/universities/arka-jain-university-online/mba/marketing": {
    description: "Online MBA in Marketing from Arka Jain University: ₹1,08,500 fees, eligibility, syllabus and admission 2026. NAAC A. UGC-DEB approved. Compare before you enrol.",
  },
  "/universities/chhatrapati-shahu-ji-maharaj-university-online": {
    description: "Chhatrapati Shahu Ji Maharaj University online courses: B.Com, BBA, BCA. MBA ₹50,000–₹1,20,000 fees. NAAC A++. UGC-DEB approved. 30+ specialisations.",
  },
  "/universities/chhatrapati-shahu-ji-maharaj-university-online/mba": {
    description: "CSJMU Online MBA 2026: ₹50,000–₹1,20,000 fees, 7+ specialisations, NAAC A++. UGC-DEB approved. See honest review, syllabus and placement data.",
  },
  "/universities/devi-ahilya-vishwavidyalaya-online": {
    // Q-IG2 and hub facts (2026-12-02): MBA not confirmed online; NAAC grade dated (lib/seo/naac-dated.ts).
    // Hub facts QA (2026-12-03): the MA is on the UGC-DEB register for the 2026-27 July online session
    // (rows 12476 MA Economics, 12477 MA Sociology; deb.ugc.ac.in/Home/HEI_Prog_List, read 2026-12-02).
    description: "Devi Ahilya Vishwavidyalaya online courses: MA. UGC-DEB lists its online MA for 2026-27; its MBA is not confirmed as online. NAAC A+ (2019 cycle).",
  },
  "/universities/graphic-era-university-online": {
    description: "Graphic Era University online courses: B.Com, BBA, BCA. NIRF #48 University, NAAC A+. UGC-DEB approved. 25+ specialisations. Based in Dehradun.",
  },
  "/universities/guru-jambheshwar-university-online": {
    description: "Guru Jambheshwar University of Science and Technology online courses: B.Com, MA, M.Com. NAAC A+. UGC-DEB approved. 24+ specialisations. Based in Hisar.",
  },
  "/universities/shivaji-university-online": {
    description: "Shivaji University online courses: M.Com, MBA. NAAC A++. UGC-DEB approved. 12+ specialisations. Based in Kolhapur. Check 2026 eligibility, syllabus & placement data free.",
  },
}

// Applies a pin to a Metadata-shaped object: title, description and the
// openGraph/twitter copies of both. title is set as absolute so the root
// layout template cannot alter the pinned string.
export function applyHeadPin<T extends Record<string, any>>(path: string, meta: T): T {
  const pin = C04_HEAD_PINS[path] ?? BCA_FACTFIX_HEAD_PINS[path] ?? MCA_FACTFIX_HEAD_PINS[path] ?? MA_FACTFIX_HEAD_PINS[path]
  if (!pin) return meta
  const out: Record<string, any> = { ...meta }
  if (pin.title) {
    out.title = { absolute: pin.title }
    if (out.openGraph) out.openGraph = { ...out.openGraph, title: pin.title }
    if (out.twitter) out.twitter = { ...out.twitter, title: pin.title }
  }
  if (pin.description) {
    out.description = pin.description
    if (out.openGraph) out.openGraph = { ...out.openGraph, description: pin.description }
    if (out.twitter) out.twitter = { ...out.twitter, description: pin.description }
  }
  return out as T
}

// /fees counts universities with feeMin > 0 in its title and H1. C04 set the
// placeholder feeMin of these three to 0, which would move that frozen count
// (125 to 122 on integ). Their pre-C04 feeMin is used for the head count only;
// the table and body use the corrected data. Remove an entry with C04-Q5.
export const C04_HEAD_FEEMIN: Readonly<Record<string, number>> = {
  'devi-ahilya-vishwavidyalaya-online': 75000,
  'banasthali-vidyapith-online': 90000,
  'guru-jambheshwar-university-online': 60000,
}
export function c04HeadFeeMin(id: string, feeMin: number): number {
  return C04_HEAD_FEEMIN[id] ?? feeMin
}
