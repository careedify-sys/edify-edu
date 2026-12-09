// lib/internal-links.ts — Maps university program pages to their associated blogs.
// Drives BlogRelatedLinks (blog → program) and ProgramBlogLinks (program → blog).

export interface BlogEntry {
  slug: string
  label: string
}

// Exact-match anchor for the query this programme should rank on. Added
// 2026-10-27 from Semrush Position Tracking (India, mobile): Google was ranking
// the hub or a spec page for a commercial query the review blog answers better.
// Rendered on the hub (ProgramBlogLinks) and on every spec page under it
// (UniSpecBody), so the competing pages all point at the blog with the query
// as anchor text.
export interface KeywordLink {
  slug: string
  anchor: string
}

export interface ProgramLinks {
  universityName: string
  shortName: string
  programPage: string
  comparePage?: string
  verifyPage?: string
  keywordLink?: KeywordLink
  // The hub still owns its fee query, so it keeps its fee-led title and H1
  // even with a keywordLink. Shoolini: hub ranks 12 for "shoolini university
  // mba fees", blog 34 (Semrush, 27 Oct 2026, mobile).
  keepHubTitle?: boolean
  blogs: BlogEntry[]
}

export const UNIVERSITY_PROGRAM_LINKS: Record<string, Partial<Record<string, ProgramLinks>>> = {
  'amity-university-online': {
    mba: {
      universityName: 'Amity University Online',
      shortName: 'Amity',
      programPage: '/universities/amity-university-online/mba',
      keywordLink: { slug: 'amity-online-mba-review-2026', anchor: 'Amity Online MBA fees and review' },
      comparePage: '/compare?a=amity-university-online&b=nmims-online',
      verifyPage: '/verify/amity-university-online',
      blogs: [
        { slug: 'amity-online-mba-review-2026', label: 'Amity Online MBA Fees 2026: ₹2,07,000–₹2,25,000 and Review' },
        { slug: 'amity-online-mba-hr-worth-it', label: 'Is Amity Online MBA in HR Worth It? Honest Verdict 2026' },
        { slug: 'is-amity-university-online-fake-or-legit-2026', label: 'Is Amity University Online Fake or Legit? 2026' },
      ],
    },
    mca: {
      universityName: 'Amity University Online',
      shortName: 'Amity',
      programPage: '/universities/amity-university-online/mca',
      verifyPage: '/verify/amity-university-online',
      blogs: [
        { slug: 'amity-online-mca-fees-review', label: 'Amity Online MCA: Fees, Specialisations and Honest Review 2026' },
      ],
    },
  },
  'nmims-online': {
    mba: {
      universityName: 'NMIMS Online',
      shortName: 'NMIMS',
      programPage: '/universities/nmims-online/mba',
      keywordLink: { slug: 'nmims-online-mba-review-2026', anchor: 'NMIMS Online MBA fees and review' },
      comparePage: '/compare?a=nmims-online&b=amity-university-online',
      blogs: [
        { slug: 'nmims-online-mba-review-2026', label: 'NMIMS Online MBA Fees 2026: ₹1,96,000–₹2,20,000 and Review' },
        { slug: 'is-nmims-online-fake-or-legit-2026', label: 'Is NMIMS Online Fake or Legit? 2026' },
        { slug: 'is-nmims-government-or-private', label: 'Is NMIMS Government or Private?' },
        { slug: 'what-is-nmims-cdoe', label: 'What Is NMIMS CDOE?' },
        { slug: 'is-nmims-online-mba-worth-it-2026', label: 'Is the NMIMS Online MBA Worth It?' },
      ],
    },
    bba: {
      universityName: 'NMIMS Online',
      shortName: 'NMIMS',
      programPage: '/universities/nmims-online/bba',
      blogs: [
        { slug: 'nmims-online-bba-review-2026', label: 'NMIMS Online BBA Review 2026: Fees, BA Electives, Honest Take' },
      ],
    },
  },
  'symbiosis-university-online': {
    mba: {
      universityName: 'Symbiosis Online (SSODL)',
      shortName: 'Symbiosis',
      programPage: '/universities/symbiosis-university-online/mba',
      // /mba/international-business was ranking 73 for this query.
      keywordLink: { slug: 'symbiosis-online-mba-review-2026', anchor: 'Symbiosis Online MBA fees and review' },
      blogs: [
        { slug: 'symbiosis-online-mba-review-2026', label: 'Symbiosis Online MBA Fees 2026: ₹3,70,000 and Review' },
      ],
    },
    bba: {
      universityName: 'Symbiosis Online (SSODL)',
      shortName: 'Symbiosis',
      programPage: '/universities/symbiosis-university-online/bba',
      blogs: [
        { slug: 'symbiosis-online-bba-review-2026', label: 'Symbiosis Online BBA Review 2026: Fees, SSODL, Honest Take' },
      ],
    },
  },
  'dr-dy-patil-vidyapeeth-online': {
    mba: {
      universityName: 'Dr. D.Y. Patil Vidyapeeth, Pune Online (DPU-COL)',
      shortName: 'DPU-COL',
      programPage: '/universities/dr-dy-patil-vidyapeeth-online/mba',
      comparePage: '/compare?a=dr-dy-patil-vidyapeeth-online&b=dy-patil-university-online',
      verifyPage: '/verify/dr-dy-patil-vidyapeeth-pune-online',
      blogs: [
        { slug: 'is-dy-patil-online-fake-or-legit-2026', label: 'Is DY Patil Online Fake or Legit? 2026 (DPU-COL vs Navi Mumbai)' },
        { slug: 'dy-patil-online-mba-review', label: 'DY Patil Online MBA Fees 2026: ₹1,89,400 Review and Honest Verdict' },
      ],
    },
  },
  'lovely-professional-university-online': {
    mba: {
      universityName: 'LPU Online',
      shortName: 'LPU',
      programPage: '/universities/lovely-professional-university-online/mba',
      keywordLink: { slug: 'online-mba-lpu-review-2026', anchor: 'LPU Online MBA fees and review' },
      comparePage: '/compare?a=lovely-professional-university-online&b=amity-university-online',
      blogs: [
        { slug: 'online-mba-lpu-review-2026', label: 'LPU Online MBA Fees 2026: ₹2,00,000 and Review' },
        { slug: 'is-lpu-online-fake-or-legit-2026', label: 'Is LPU Online Fake or Legit? 2026' },
      ],
    },
  },
  'manipal-university-jaipur-online': {
    mba: {
      universityName: 'Manipal University Jaipur Online',
      shortName: 'MUJ',
      programPage: '/universities/manipal-university-jaipur-online/mba',
      keywordLink: { slug: 'muj-online-mba-review-2026', anchor: 'MUJ Online MBA fees and review' },
      comparePage: '/compare?a=manipal-university-jaipur-online&b=amity-university-online',
      blogs: [
        { slug: 'is-manipal-university-jaipur-fake-or-legit-2026', label: 'Is Manipal University Jaipur Fake or Legit? 2026 Fact Check' },
        { slug: 'muj-online-mba-review-2026', label: 'MUJ Online MBA Fees 2026: ₹1,84,000 (₹1,56,400 After 15%)' },
      ],
    },
    bba: {
      universityName: 'Manipal University Jaipur Online',
      shortName: 'MUJ',
      programPage: '/universities/manipal-university-jaipur-online/bba',
      blogs: [
        { slug: 'muj-online-bba-review-2026', label: 'MUJ Online BBA Review 2026: Fees, EMI, Honest Take' },
      ],
    },
  },
  'manipal-academy-higher-education-online': {
    mba: {
      universityName: 'Manipal Academy of Higher Education Online',
      shortName: 'MAHE',
      programPage: '/universities/manipal-academy-higher-education-online/mba',
      keywordLink: { slug: 'mahe-online-mba-review-2026', anchor: 'MAHE Online MBA fees and review' },
      blogs: [
        { slug: 'online-manipal-mba-review-2026', label: 'Online Manipal MBA Review 2026: Fees, Accreditation and Placement' },
        { slug: 'mahe-online-mba-review-2026', label: 'MAHE Online MBA Fees 2026: ₹2,92,000 and Review' },
      ],
    },
    bba: {
      universityName: 'Manipal Academy of Higher Education Online',
      shortName: 'MAHE',
      programPage: '/universities/manipal-academy-higher-education-online/bba',
      blogs: [
        { slug: 'mahe-online-bba-review-2026', label: 'MAHE Online BBA Review 2026: Fees, Honors Track, Honest Take' },
      ],
    },
  },
  'ignou-online': {
    mba: {
      universityName: 'IGNOU Online',
      shortName: 'IGNOU',
      programPage: '/universities/ignou-online/mba',
      keywordLink: { slug: 'ignou-online-mba-review-2026', anchor: 'IGNOU Online MBA fees and review' },
      blogs: [
        { slug: 'ignou-online-mba-review-2026', label: 'IGNOU Online MBA Fees 2026 and Review' },
        { slug: 'is-ignou-fake-or-legit-2026', label: 'Is IGNOU Fake or Legit? The Real Question Is Not the One You Are Asking' },
      ],
    },
  },
  // Sprint 1 Task 5: added so the Jamia Hamdard MBA hub links back to the review blog.
  'jamia-hamdard-online': {
    mba: {
      universityName: 'JAMIA HAMDARD Online',
      shortName: 'Jamia Hamdard',
      programPage: '/universities/jamia-hamdard-online/mba',
      verifyPage: '/verify/jamia-hamdard-online',
      blogs: [
        { slug: 'jamia-hamdard-mba-2026', label: 'Jamia Hamdard Online MBA Review 2026: Worth It or Skip It?' },
        { slug: 'is-jamia-hamdard-online-fake-or-legit-2026', label: 'Is Jamia Hamdard Online Fake or Legit? And the Ranking Number Nobody Shows You' },
      ],
    },
  },
  // Added 2026-10-07 with the restore of the 14 legitimacy posts. Integral was
  // the only one of the 14 with no UNIVERSITY_PROGRAM_LINKS key at all, so its
  // post emitted no CollegeOrUniversity schema even before the consolidation.
  'integral-university-online': {
    mba: {
      universityName: 'Integral University Online',
      shortName: 'Integral University',
      programPage: '/universities/integral-university-online/mba',
      verifyPage: '/verify/integral-university-online',
      blogs: [
        { slug: 'is-integral-university-online-fake-or-legit-2026', label: 'Is Integral University Online Fake or Legit? And the NIRF Rank That Does Not Apply to You' },
      ],
    },
  },
  'sikkim-manipal-university-online': {
    mba: {
      universityName: 'Sikkim Manipal University Online',
      shortName: 'SMU',
      programPage: '/universities/sikkim-manipal-university-online/mba',
      // Hub ranked 50 for this query, the blog 4.
      keywordLink: { slug: 'smu-online-mba-review', anchor: 'SMU Online MBA fees and review' },
      blogs: [
        { slug: 'smu-online-mba-review', label: 'SMU Online MBA Fees 2026: ₹1,20,000 and Review' },
      ],
    },
  },
  'chandigarh-university-online': {
    mba: {
      universityName: 'Chandigarh University Online',
      shortName: 'CU Online',
      programPage: '/universities/chandigarh-university-online/mba',
      comparePage: '/compare?a=chandigarh-university-online&b=amity-university-online',
      blogs: [
        { slug: 'chandigarh-university-online-mba-review', label: 'Chandigarh University Online MBA Fees 2026: ₹1.75L Review and Honest Verdict' },
        { slug: 'is-chandigarh-university-online-fake-or-legit-2026', label: 'Is Chandigarh University Online Fake or Legit? 2026' },
      ],
    },
    bba: {
      universityName: 'Chandigarh University Online',
      shortName: 'CU Online',
      programPage: '/universities/chandigarh-university-online/bba',
      blogs: [
        { slug: 'chandigarh-online-bba-review-2026', label: 'Chandigarh Online BBA Review 2026: Fees, Scholarship, Honest Take' },
      ],
    },
  },
  'jain-university-online': {
    mba: {
      universityName: 'Jain University Online',
      shortName: 'Jain',
      programPage: '/universities/jain-university-online/mba',
      keywordLink: { slug: 'jain-online-mba-review-2026', anchor: 'Jain Online MBA fees and review' },
      blogs: [
        { slug: 'jain-online-mba-review-2026', label: 'Jain Online MBA Fees 2026: ₹1,60,000–₹2,98,000 and Review' },
      ],
    },
  },
  'galgotias-university-online': {
    mba: {
      universityName: 'Galgotias University Online',
      shortName: 'Galgotias',
      programPage: '/universities/galgotias-university-online/mba',
      // Hub ranked 33 for "galgotia mba fees"; the blog ranks 4 for the
      // "galgotias" spelling. The anchor keeps the no-s spelling on purpose.
      keywordLink: { slug: 'galgotias-online-mba-review', anchor: 'Galgotias Online MBA fees and review' },
      blogs: [
        { slug: 'galgotias-online-mba-review', label: 'Galgotias Online MBA Fees 2026: ₹80,200 and Review' },
        { slug: 'is-galgotias-university-online-fake-or-legit-2026', label: 'Is Galgotias University Online Fake or Legit? 2026' },
      ],
    },
  },
  'dy-patil-university-online': {
    mba: {
      universityName: 'DY Patil University Online',
      shortName: 'DY Patil',
      programPage: '/universities/dy-patil-university-online/mba',
      blogs: [],
    },
  },
  'bits-pilani-work-integrated-online': {
    mba: {
      universityName: 'BITS Pilani WILP Online',
      shortName: 'BITS Pilani WILP',
      programPage: '/universities/bits-pilani-work-integrated-online/mba',
      blogs: [
        { slug: 'bits-pilani-online-mba-review-2026', label: 'BITS Pilani Online MBA Review 2026: WILP Fees & Honest Take' },
      ],
    },
  },
  'shoolini-university-online': {
    mba: {
      universityName: 'Shoolini University Online',
      shortName: 'Shoolini',
      programPage: '/universities/shoolini-university-online/mba',
      keywordLink: { slug: 'shoolini-online-mba-review', anchor: 'Shoolini Online MBA fees and review' },
      keepHubTitle: true,
      blogs: [
        { slug: 'shoolini-online-mba-review', label: 'Shoolini Online MBA Review 2026: Pharma and Biotech' },
      ],
    },
    // Added 2026-12-09 with the two review posts Rishi requested on 4 Dec. No
    // keywordLink: the hubs keep their own titles and anchors unchanged.
    bba: {
      universityName: 'Shoolini University Online',
      shortName: 'Shoolini',
      programPage: '/universities/shoolini-university-online/bba',
      blogs: [
        { slug: 'shoolini-university-online-bba-review', label: 'Shoolini University Online BBA Review 2027' },
      ],
    },
    bca: {
      universityName: 'Shoolini University Online',
      shortName: 'Shoolini',
      programPage: '/universities/shoolini-university-online/bca',
      blogs: [
        { slug: 'shoolini-university-online-bca-review', label: 'Shoolini University Online BCA Review 2027' },
      ],
    },
  },

  // ── Added 2026-08-23 ──────────────────────────────────────────────────────
  // 22 of 40 review blogs had no entry here, so BlogRelatedLinks never rendered
  // and those blogs passed nothing back to their programme hub. The 9 below are
  // the single-university reviews whose hub is present in valid-urls.json, i.e.
  // resolves and is indexable.
  //
  // Deliberately NOT added:
  //   imt-ghaziabad-online-mba-review-2026, xlri-online-mba-review-2026
  //     no such university in lib/data.ts, so there is no hub to point at.
  //   lpu-online-bba-review-2026
  //     hub exists but is noindex (fails shouldIndexProgrammeHub: no page
  //     content JSON and no verified fee). Add once the fee data lands.
  //   the four "x-vs-y" comparison posts and the topic posts
  //     no single university owns them.
  //
  // ── Revised 2026-08-29 (revenue-first track) ──────────────────────────────
  // nmims-online-bba-review-2026 and chandigarh-online-bba-review-2026 are now
  // wired: both hubs resolve a verified fee, so shouldIndexProgrammeHub passes
  // and both serve index,follow live. lpu-online-bba-review-2026 stays out,
  // /universities/lovely-professional-university-online/bba is still Rule 4a
  // suppressed (pd.fees '₹0.2L – ₹1.5L' vs reference 161600-200000).
  //
  // Also registered here: is-parul-university-online-fake-or-legit-2026 and
  // is-galgotias-university-online-fake-or-legit-2026. Both shipped 26-27 Aug
  // without an entry, so app/blog/[slug] emitted no CollegeOrUniversity JSON-LD
  // for either. Registering the slug is what turns that schema block on.
  'vignan-university-online': {
    mba: {
      universityName: "Vignan's Foundation for Science, Technology & Research Online",
      shortName: 'Vignan',
      programPage: '/universities/vignan-university-online/mba',
      keywordLink: { slug: 'vignan-online-mba-review', anchor: 'Vignan Online MBA fees and review' },
      blogs: [
        { slug: 'vignan-online-mba-review', label: 'Vignan Online MBA Fees 2026: ₹90,000 and Review' },
      ],
    },
  },
  'dayananda-sagar-university-online': {
    mba: {
      universityName: 'Dayananda Sagar University Online',
      shortName: 'DSU',
      programPage: '/universities/dayananda-sagar-university-online/mba',
      keywordLink: { slug: 'dsu-online-mba-review', anchor: 'DSU Online MBA fees and review' },
      blogs: [
        { slug: 'dsu-online-mba-review', label: 'DSU Online MBA Fees 2026: ₹1,30,000 and Review' },
      ],
    },
  },
  'uttaranchal-university-online': {
    mba: {
      universityName: 'Uttaranchal University Online',
      shortName: 'Uttaranchal',
      programPage: '/universities/uttaranchal-university-online/mba',
      keywordLink: { slug: 'uu-doon-online-mba-review', anchor: 'Uttaranchal University Online MBA fees and review' },
      blogs: [
        { slug: 'uu-doon-online-mba-review', label: 'Uttaranchal University Online MBA Fees 2026: ₹1,48,000' },
      ],
    },
  },
  'arka-jain-university-online': {
    mba: {
      universityName: 'ARKA JAIN University Online',
      shortName: 'ARKA JAIN',
      programPage: '/universities/arka-jain-university-online/mba',
      keywordLink: { slug: 'arka-jain-online-mba-review', anchor: 'ARKA JAIN Online MBA fees and review' },
      blogs: [
        { slug: 'arka-jain-online-mba-review', label: 'ARKA JAIN Online MBA Fees 2026: ₹1,08,500 and Review' },
      ],
    },
  },
  'noida-international-university-online': {
    mba: {
      universityName: 'Noida International University Online',
      shortName: 'NIU',
      programPage: '/universities/noida-international-university-online/mba',
      keywordLink: { slug: 'noida-international-university-online-mba-review', anchor: 'NIU Online MBA fees and review' },
      blogs: [
        { slug: 'noida-international-university-online-mba-review', label: 'NIU Online MBA Fees 2026 and Review' },
      ],
    },
  },
  'jaypee-university-online': {
    mba: {
      universityName: 'Jaypee Institute of Information Technology Online',
      shortName: 'Jaypee JIIT',
      programPage: '/universities/jaypee-university-online/mba',
      keywordLink: { slug: 'jaypee-jiit-online-mba-review', anchor: 'Jaypee JIIT Online MBA fees and review' },
      blogs: [
        { slug: 'jaypee-jiit-online-mba-review', label: 'Jaypee JIIT Online MBA Fees 2026: ₹1,75,000 and Review' },
      ],
    },
  },
  'deen-dayal-upadhyay-gorakhpur-university-online': {
    mba: {
      universityName: 'DDU Gorakhpur University Online',
      shortName: 'DDU Gorakhpur',
      programPage: '/universities/deen-dayal-upadhyay-gorakhpur-university-online/mba',
      keywordLink: { slug: 'ddu-gorakhpur-online-mba-review', anchor: 'DDU Gorakhpur Online MBA fees and review' },
      verifyPage: '/verify/deen-dayal-upadhyay-gorakhpur-university-online',
      blogs: [
        { slug: 'ddu-gorakhpur-online-mba-review', label: 'DDU Gorakhpur Online MBA Fees 2026: ₹52,500 and Review' },
        { slug: 'is-ddu-gorakhpur-online-fake-or-legit-2026', label: 'Is DDU Gorakhpur Online Fake or Legit? A NAAC A++ Degree at a Price That Makes People Doubt It' },
      ],
    },
  },
  'bharati-vidyapeeth-university-online': {
    mba: {
      universityName: 'Bharati Vidyapeeth Online',
      shortName: 'Bharati Vidyapeeth',
      programPage: '/universities/bharati-vidyapeeth-university-online/mba',
      keywordLink: { slug: 'bharati-vidyapeeth-online-mba-review', anchor: 'Bharati Vidyapeeth Online MBA fees and review' },
      verifyPage: '/verify/bharati-vidyapeeth-online',
      blogs: [
        { slug: 'bharati-vidyapeeth-online-mba-review', label: 'Bharati Vidyapeeth Online MBA Fees 2026: ₹1,78,000' },
      ],
    },
  },
  // Added 2026-08-29 (revenue-first track). Mangalayatan had no entry at all
  // despite every one of its seven hubs serving 200 and index,follow, and
  // despite /verify/mangalayatan-university-online being the best performing
  // converting-university URL on the site (19 clicks, 1.95% CTR, position 4.85
  // in the 28-day GSC export).
  'mangalayatan-university-online': {
    mba: {
      universityName: 'Mangalayatan University Online',
      shortName: 'Mangalayatan',
      programPage: '/universities/mangalayatan-university-online/mba',
      comparePage: '/compare?a=mangalayatan-university-online&b=sharda-university-online',
      verifyPage: '/verify/mangalayatan-university-online',
      blogs: [
        { slug: 'is-mangalayatan-university-online-fake-or-legit-2026', label: 'Is Mangalayatan University Online Fake or Legit? 2026' },
      ],
    },
  },
  // Added 2026-08-29 (revenue-first track). Sharda had no entry at all despite
  // being a converting university with five of six hubs at 200 + index,follow.
  // The BCA hub is excluded: it is still Rule 4a fee-suppressed and noindex.
  'sharda-university-online': {
    mba: {
      universityName: 'Sharda University Online',
      shortName: 'Sharda',
      programPage: '/universities/sharda-university-online/mba',
      comparePage: '/compare?a=sharda-university-online&b=nmims-online',
      verifyPage: '/verify/sharda-university-online',
      blogs: [
        { slug: 'is-sharda-university-online-fake-or-legit-2026', label: 'Is Sharda University Online Fake or Legit? 2026' },
      ],
    },
  },
  'parul-university-online': {
    mba: {
      universityName: 'Parul University Online',
      shortName: 'Parul',
      programPage: '/universities/parul-university-online/mba',
      keywordLink: { slug: 'parul-online-mba-review', anchor: 'Parul Online MBA fees and review' },
      verifyPage: '/verify/parul-university-online',
      blogs: [
        { slug: 'parul-online-mba-review', label: 'Parul Online MBA Fees 2026: ₹1,50,000 and Review' },
        { slug: 'is-parul-university-online-fake-or-legit-2026', label: 'Is Parul University Online Fake or Legit? 2026' },
      ],
    },
  },
  // MBA entry added 2026-10-27. /mba/finance was ranking 88 for "amrita online
  // mba" and the MBA hub had no link to the review at all. Registering the slug
  // also turns on BlogRelatedLinks and the CollegeOrUniversity JSON-LD on the
  // review; the hub is index,follow in valid-urls.json.
  'amrita-vishwa-vidyapeetham-online': {
    mba: {
      universityName: 'Amrita Vishwa Vidyapeetham Online',
      shortName: 'Amrita',
      programPage: '/universities/amrita-vishwa-vidyapeetham-online/mba',
      keywordLink: { slug: 'amrita-online-mba-review', anchor: 'Amrita Online MBA fees and review' },
      blogs: [
        { slug: 'amrita-online-mba-review', label: 'Amrita Online MBA Fees 2026: ₹1,76,000–₹2,60,000 and Review' },
      ],
    },
    bba: {
      universityName: 'Amrita Vishwa Vidyapeetham Online',
      shortName: 'Amrita',
      programPage: '/universities/amrita-vishwa-vidyapeetham-online/bba',
      blogs: [
        { slug: 'amrita-online-bba-review-2026', label: 'Amrita Online BBA Review 2026: AHEAD Fees, Honest Take' },
      ],
    },
  },
}

// Reverse map: blog slug → { universityId, program }
export const BLOG_TO_UNIVERSITY: Record<string, { universityId: string; program: string }> =
  Object.entries(UNIVERSITY_PROGRAM_LINKS).reduce(
    (acc, [uniId, programs]) => {
      Object.entries(programs || {}).forEach(([prog, config]) => {
        if (!config) return
        config.blogs.forEach(({ slug }) => {
          acc[slug] = { universityId: uniId, program: prog }
        })
      })
      return acc
    },
    {} as Record<string, { universityId: string; program: string }>
  )

export function getProgramLinks(universityId: string, program: string): ProgramLinks | null {
  return UNIVERSITY_PROGRAM_LINKS[universityId]?.[program] ?? null
}

export function getUniversityFromBlog(
  blogSlug: string
): { universityId: string; program: string; links: ProgramLinks } | null {
  const entry = BLOG_TO_UNIVERSITY[blogSlug]
  if (!entry) return null
  const links = getProgramLinks(entry.universityId, entry.program)
  if (!links) return null
  return { ...entry, links }
}
