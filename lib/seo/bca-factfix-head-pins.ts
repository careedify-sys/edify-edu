// lib/seo/bca-factfix-head-pins.ts
//
// Head pins for the BCA fact fixes (2026-12-02, FIX-LOG "BCA fact fixes A+B+C").
// The verify sheets of that day removed unoffered BCA specialisations, added
// sourced BCA fees and suppressed unsourced ones in lib/data.ts. Titles and metas
// are derived from those fields, and the rule is no title or meta changes, so
// each path below keeps its exact title and description from the 840bb450 build
// while the page body shows the corrected facts. Same mechanism as C04
// (lib/seo/c04-head-pins.ts, applyHeadPin). Remove a path to let its head follow
// the data again.

import type { HeadPin } from './c04-head-pins'

export const BCA_FACTFIX_HEAD_PINS: Readonly<Record<string, HeadPin>> = {
  "/universities/assam-don-bosco-university-online": {
    description: "Assam Don Bosco University online courses: MBA, MCA, BBA. NAAC A. UGC-DEB approved. 14+ specialisations. Based in Guwahati.",
  },
  "/universities/assam-don-bosco-university-online/bca": {
    title: "Assam Don Bosco Univ Online BCA 2026 | edifyedu.in",
    description: "Assam Don Bosco Univ Online BCA 2026: 1+ specialisations, NAAC A. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/chandigarh-university-online": {
    description: "Chandigarh University online courses: MBA, MCA, BBA. MBA ₹1,75,125–₹2,38,000 fees. NIRF #19 University, NAAC A+. UGC-DEB approved. 32+ specialisations.",
  },
  "/universities/chandigarh-university-online/bca": {
    description: "Chandigarh University Online BCA 2026: ₹1,77,000 fees, 1+ specialisations, NAAC A+, NIRF #19 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/charusat-university-online": {
    description: "CHARUSAT (Charotar University of Science & Technology) online courses: MBA, MCA, BCA. NAAC A+. UGC-DEB approved. 7+ specialisations.",
  },
  "/universities/charusat-university-online/bca": {
    title: "CHARUSAT Online BCA 2026: NAAC A+ [Review] | edifyedu.in",
    description: "CHARUSAT Online BCA 2026: 1+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/chhatrapati-shahu-ji-maharaj-university-online/bca": {
    description: "CSJMU Online BCA 2026: 6+ specialisations, NAAC A++. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/dayananda-sagar-university-online": {
    description: "Dayananda Sagar University online courses: MBA, MCA, BCA. MBA ₹1,30,000 fees. NAAC A+. UGC-DEB approved. 29+ specialisations. Based in Bangalore.",
  },
  "/universities/dayananda-sagar-university-online/bca": {
    description: "Dayananda Sagar Univ Online BCA 2026: 1+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/dr-babasaheb-ambedkar-open-university-online": {
    description: "Dr. Babasaheb Ambedkar Open University online courses: MBA, MCA, BCA. NAAC A++. UGC-DEB approved. 8+ specialisations. Based in Ahmedabad.",
  },
  "/universities/dr-babasaheb-ambedkar-open-university-online/bca": {
    title: "BAOU Ahmedabad Online BCA 2026 | edifyedu.in",
    description: "BAOU Ahmedabad Online BCA 2026: 1+ specialisations, NAAC A++. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/dr-br-ambedkar-university-online/bca": {
    title: "DBRAU Online BCA 2026 | edifyedu.in",
    description: "DBRAU Online BCA 2026: 1+ specialisations. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/dr-br-ambedkar-university-online/bca/general": {
    title: "DBRAU BCA General 2026: UGC-DEB Approved | edifyedu.in",
    description: "Dr. B.R. Ambedkar University Online BCA in General 2026: fees on request. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/galgotias-university-online": {
    description: "Galgotias University online courses: MBA, MCA, BBA. MBA ₹80,200 fees. NAAC A+. UGC-DEB approved. 16+ specialisations. Based in Greater Noida.",
  },
  "/universities/galgotias-university-online/bca": {
    description: "Galgotias University Online BCA 2026: ₹83,200 fees, 2+ specialisations, NAAC A+. UGC-DEB approved 3-year degree.",
  },
  "/universities/gla-university-online": {
    description: "GLA University online courses: MBA, MCA, BBA. NAAC A+. UGC-DEB approved. 20+ specialisations. Based in Mathura. Check 2026 eligibility, syllabus & placement data free.",
  },
  "/universities/gla-university-online/bca": {
    description: "GLA University Online BCA 2026: ₹99,800 fees, 3+ specialisations, NAAC A+. UGC-DEB approved 3-year degree.",
  },
  "/universities/gls-university-online": {
    description: "GLS University online courses: MBA, BBA, BCA. MBA ₹1,90,000 fees. NAAC A+. UGC-DEB approved. 12+ specialisations. Based in Ahmedabad.",
  },
  "/universities/gls-university-online/bca": {
    description: "GLS University Online BCA 2026: 3+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/graphic-era-university-online/bca": {
    description: "Graphic Era Univ Online BCA 2026: 6+ specialisations, NAAC A+, NIRF #48 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/gujarat-university-online/bca": {
    title: "Gujarat University Online BCA 2026 | edifyedu.in",
    description: "Gujarat University Online BCA 2026: 1+ specialisations, NAAC A+, NIRF #74 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/gujarat-university-online/bca/computer-applications": {
    description: "Gujarat University Online BCA in Computer Applications 2026: fees on request, NAAC A+, NIRF #74 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/guru-ghasidas-vishwavidyalaya-online": {
    description: "Guru Ghasidas Vishwavidyalaya (GGU) online courses: MBA, MCA, B.Com. NAAC A++. UGC-DEB approved. 7+ specialisations. Check 2026 eligibility, syllabus & placement data free.",
  },
  "/universities/guru-ghasidas-vishwavidyalaya-online/bca": {
    title: "Guru Ghasidas Univ Online BCA 2026 | edifyedu.in",
    description: "Guru Ghasidas Univ Online BCA 2026: 1+ specialisations, NAAC A++. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/hindustan-institute-technology-online": {
    description: "Hindustan Institute of Technology and Science (CODE) online courses: MBA, MCA. NAAC A+. UGC-DEB approved. 4+ specialisations. Based in Chennai.",
  },
  "/universities/ignou-online": {
    description: "Indira Gandhi National Open University (IGNOU) online courses: MBA, MCA, B.Com. MBA ₹66,000 fees. NAAC A++. UGC-DEB approved. 39+ specialisations.",
  },
  "/universities/ignou-online/bca": {
    description: "IGNOU Online BCA 2026: 1+ specialisations, NAAC A++. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/integral-university-online": {
    description: "Integral University online courses: MBA, BCA, B.Com. MBA ₹1,10,000 fees. NAAC A+. UGC-DEB approved. 16+ specialisations. Based in Lucknow.",
  },
  "/universities/integral-university-online/bca": {
    description: "Integral University Online BCA 2026: ₹75,300 fees, 1+ specialisations, NAAC A+. UGC-DEB approved 3-year degree.",
  },
  "/universities/jamia-hamdard-online": {
    description: "Jamia Hamdard online courses: B.Com, BBA, BCA. NIRF #47 University, NAAC A+. UGC-DEB approved. 32+ specialisations. Based in New Delhi.",
  },
  "/universities/jamia-hamdard-online/bca": {
    title: "Jamia Hamdard Online BCA 2026 | edifyedu.in",
    description: "Jamia Hamdard Online BCA 2026: 6+ specialisations, NAAC A+, NIRF #47 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/lovely-professional-university-online": {
    description: "Lovely Professional University online courses: MBA, MCA, BBA. MBA ₹2,00,000 fees. NIRF #31 University, NAAC A++. UGC-DEB approved. 39+ specialisations.",
  },
  "/universities/lovely-professional-university-online/bca": {
    description: "LPU Online BCA 2026: ₹1,11,360–₹1,22,400 fees, 3+ specialisations, NAAC A++, NIRF #31 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/maharishi-markandeshwar-university-online": {
    description: "Maharishi Markandeshwar (Deemed to be University) online courses: MBA, MCA, BCA. NIRF #85 University, NAAC A++. UGC-DEB approved. 10+ specialisations.",
  },
  "/universities/maharishi-markandeshwar-university-online/bca": {
    description: "MM University Online BCA 2026: 1+ specialisations, NAAC A++, NIRF #85 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/mangalayatan-university-online/bca": {
    title: "Mangalayatan Univ Online BCA 2026 | edifyedu.in",
    description: "Mangalayatan Univ Online BCA 2026: 1+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/mangalayatan-university-online/bca/general": {
    title: "Mangalayatan Univ BCA General 2026 | edifyedu.in",
    description: "Mangalayatan University Online BCA in General 2026: fees on request, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca": {
    title: "MATS University Online BCA Fees 2026: ₹90,000 | edifyedu.in",
    description: "MATS University Online BCA 2026: ₹90,000 fees, 6+ specialisations, NAAC A+. UGC-DEB approved 3-year degree.",
  },
  "/universities/mats-university-online/bca/ai-ml": {
    title: "MATS University BCA AI & ML 2026: ₹90,000 | edifyedu.in",
    description: "MATS University Online BCA in AI & ML 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca/cloud-computing": {
    description: "MATS University Online BCA in Cloud Computing 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca/cybersecurity": {
    description: "MATS University Online BCA in Cybersecurity 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca/data-science": {
    title: "MATS University BCA Data Science 2026: ₹90,000 | edifyedu.in",
    description: "MATS University Online BCA in Data Science 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca/general-computer-applications": {
    description: "MATS University Online BCA in General Computer Applications 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca/mobile-development": {
    description: "MATS University Online BCA in Mobile Development 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mats-university-online/bca/web-development": {
    description: "MATS University Online BCA in Web Development 2026: ₹90,000 fees, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/mody-university-online": {
    description: "Mody University of Science and Technology online courses: BA, B.Com, BCA. NAAC A+. UGC-DEB approved. 41+ specialisations. Based in Jaipur.",
  },
  "/universities/mody-university-online/bca": {
    description: "Mody University Online BCA 2026: 6+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/sage-university-online": {
    description: "SAGE University online courses: BBA, BCA, MA. NAAC A+. UGC-DEB approved. 31+ specialisations. Based in Bhopal. Check 2026 eligibility, syllabus & placement data free.",
  },
  "/universities/sage-university-online/bca": {
    description: "SAGE University Online BCA 2026: 6+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/savitribai-phule-pune-university-online/bca": {
    title: "SPPU Online BCA Fees 2026: ₹1,31,160 | edifyedu.in",
    description: "SPPU Online BCA 2026: ₹1,31,160 fees, 1+ specialisations, NAAC A++, NIRF #56 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/savitribai-phule-pune-university-online/bca/general": {
    title: "SPPU BCA General 2026: ₹1,31,160, NAAC A++ | edifyedu.in",
    description: "Savitribai Phule Pune University (SPPU) Online BCA in General 2026: ₹1,31,160 fees, NAAC A++, NIRF #56 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/sharda-university-online/bca": {
    description: "Sharda University Online BCA 2026: 1+ specialisations, NAAC A+, NIRF #87 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/shobhit-university-online": {
    description: "Shobhit Institute of Engineering & Technology online courses: MBA, MCA, BBA. NAAC A. UGC-DEB approved. 10+ specialisations. Based in Meerut.",
  },
  "/universities/shobhit-university-online/bca": {
    title: "Shobhit University Online BCA 2026 | edifyedu.in",
    description: "Shobhit University Online BCA 2026: 1+ specialisations, NAAC A. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/shoolini-university-online": {
    description: "Shoolini University online courses: MBA, MCA, BBA. MBA ₹1,30,000–₹1,58,000 fees. NIRF #69 University, NAAC A+. UGC-DEB approved. 31+ specialisations.",
  },
  "/universities/shoolini-university-online/bca": {
    description: "Shoolini University Online BCA 2026: 5+ specialisations, NAAC A+, NIRF #69 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/srm-institute-science-technology-online/bca": {
    description: "SRM Institute Online BCA 2026: 2+ specialisations, NAAC A++, NIRF #11 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/srm-university-sikkim-online": {
    description: "SRM University Sikkim online courses: MBA, BBA, BCA. NAAC A+. UGC-DEB approved. 13+ specialisations. Based in Gangtok. Check 2026 eligibility, syllabus & placement data free.",
  },
  "/universities/srm-university-sikkim-online/bca": {
    title: "SRM Sikkim Online BCA 2026: NAAC A+ [Review] | edifyedu.in",
    description: "SRM Sikkim Online BCA 2026: 3+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/srm-university-sikkim-online/bca/artificial-intelligence-machine-learning": {
    description: "SRM University Sikkim Online BCA in Artificial Intelligence & Machine Learning 2026: fees on request, NAAC A+. UGC-DEB approved 3-year degree.",
  },
  "/universities/srm-university-sikkim-online/bca/data-science": {
    title: "SRM Sikkim BCA Data Science 2026 | edifyedu.in",
    description: "SRM University Sikkim Online BCA in Data Science 2026: fees on request, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/swami-rama-himalayan-university-online/bca": {
    title: "SRHU Online BCA 2026 | edifyedu.in",
    description: "SRHU Online BCA 2026: 1+ specialisations. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/swami-rama-himalayan-university-online/bca/general": {
    title: "SRHU BCA General 2026: UGC-DEB Approved | edifyedu.in",
    description: "Swami Rama Himalayan University Online BCA in General 2026: fees on request. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  "/universities/symbiosis-university-online/bca": {
    description: "Symbiosis Online BCA 2026: ₹1,57,500 fees, 1+ specialisations, NAAC A++, NIRF #24 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/university-of-mysore-online": {
    description: "University of Mysore online courses: MBA, MCA, BBA. NIRF #71 University, NAAC A. UGC-DEB approved. 11+ specialisations. Check 2026 eligibility, syllabus & placement data free.",
  },
  "/universities/university-of-mysore-online/bca": {
    title: "University of Mysore Online BCA 2026 | edifyedu.in",
    description: "University of Mysore Online BCA 2026: 1+ specialisations, NAAC A, NIRF #71 University. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/vignan-university-online/bca": {
    description: "Vignan University Online BCA 2026: ₹1,21,000 fees, 1+ specialisations, NAAC A+, NIRF #70 University. UGC-DEB approved 3-year degree.",
  },
  "/universities/vivekananda-global-university-online": {
    description: "Vivekananda Global University online courses: MBA, MCA, BBA. NAAC A+. UGC-DEB approved. 23+ specialisations. Based in Jaipur.",
  },
  "/universities/vivekananda-global-university-online/bca": {
    title: "Vivekananda Global Online BCA 2026 | edifyedu.in",
    description: "Vivekananda Global Online BCA 2026: 4+ specialisations, NAAC A+. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.",
  },
  "/universities/vivekananda-global-university-online/bca/cloud-technology-and-information-security": {
    description: "Vivekananda Global University Online BCA in Cloud Technology and Information Security 2026: fees on request, NAAC A+. UGC-DEB approved 3-year degree.",
  },
  "/universities/vivekananda-global-university-online/bca/general": {
    title: "Vivekananda Global BCA General 2026 | edifyedu.in",
    description: "Vivekananda Global University Online BCA in General 2026: fees on request, NAAC A+. UGC-DEB approved 3-year degree. Check syllabus, eligibility & career scope free.",
  },
  // New noindexed hub (BCA block added 2026-12-02 from the verify sheet). The
  // derived description fell back to "4+ specialisations"; the university lists
  // no BCA specialisations, so pin a description that states only sourced facts.
  "/universities/hindustan-institute-technology-online/bca": {
    title: "Hindustan Institute Online BCA 2026 | edifyedu.in",
    description: "Hindustan Institute Online BCA 2026: fee and duration as the university publishes them, NAAC A+. Compare it with other online BCAs on edifyedu.in.",
  },
}
