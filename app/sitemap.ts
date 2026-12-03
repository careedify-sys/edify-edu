// app/sitemap.ts — rebuilt from Excel-sourced lib/data/valid-urls.json
// Source of truth: data/EdifyEdu_Unified_Programs_v3.xlsx (Programs sheet)
// Regenerate: npm run build:urls
//
// Priority tiers (post-indexation-cleanup 2026-05-25, crawl-fix 2026-06-10):
//   1.0  /                               (homepage)
//   0.92 /universities, /programs, /compare
//   0.90 /programs/{prog}               (program hub pages — 100% indexed)
//   0.85 /blog/{slug}, /coupons/{slug}, /fees
//   0.80 /universities/{slug}            (uni hubs — 64.9% indexed, need enrichment)
//   0.75 /universities/{slug}/{prog}     (uni+program money pages)
//   0.75 /verify/{slug}                 (university verify pages — index,follow)
//   0.75 /programs/{prog}/{spec}        (rescued GSC ranking spec pages only)
//   0.70 /universities/{slug}/{prog}/{spec} (all ~2,123 spec pages — now index,follow)
//
// EXCLUDED from sitemap (noindexed in page metadata too):
//   /programs/{prog}/{spec}             — 598 pages, 7.9% index rate, removed entirely
//                                         EXCEPTION: RESCUED_PROGRAM_PATHS are force-added

import { MetadataRoute } from 'next'
import { readFileSync } from 'fs'
import { join } from 'path'
import { getPublishedPosts } from '@/lib/blog'
import { GUIDES } from '@/lib/guides'
import { CGPA_VALUES } from './tools/cgpa-calculator/[value]/data'
import { COUPON_PAGE_SLUGS } from '@/lib/coupon-pages'
import { RESCUED_PROGRAM_PATHS } from '@/lib/seo/rescued-pages'
import { PROGRAMS_INDEX_ALLOWLIST, shouldIndexProgramsPath, MODE_UNVERIFIED_UNIS, isProgrammeModeUnverified, shouldIndexUniversity } from '@/lib/seo/should-index'
import { isMbaDebGated } from '@/lib/seo/mba-deb-gate'
import { isMaPathNoindexed } from '@/lib/seo/ma-deb-subjects'

// URL segment to programDetails label, for the programme-level mode gate (C04).
const PROG_SEG_LABEL: Record<string, string> = { mba: 'MBA', mca: 'MCA', bba: 'BBA', bca: 'BCA', bcom: 'B.Com', mcom: 'M.Com', ba: 'BA', ma: 'MA', msc: 'MSc', bsc: 'BSc' }

// MBA spec slugs that are redirect sources (Sprint 4, next.config.js).
// Safety net: even if valid-urls.json contains stale entries, the sitemap
// will not emit URLs that return 3xx.
const REDIRECT_SPEC_SLUGS = new Set([
  'marketing-management', 'data-science-analytics', 'financial-management',
  'international-business-management', 'entrepreneurship-management',
  'entrepreneurship-innovation-management', 'human-resource-management',
  'information-technology-it', 'information-technology',
  'digital-marketing-management', 'digital-marketing-sales',
  'hospital-healthcare-management', 'operations-management',
  'retail-management', 'logistics-supply-chain-management',
])

const NO_MBA_DATA_UNIS = new Set([
  'madurai-kamaraj-university-online',
  'university-of-mumbai-online',
])

// Verify slugs: static list pre-built from Supabase (run: npx tsx scripts/build-verify-slugs.ts)
// Falls back to empty array when JSON is absent — never breaks the build.
function loadVerifySlugs(): string[] {
  try {
    return JSON.parse(
      readFileSync(join(process.cwd(), 'lib', 'data', 'verify-slugs.json'), 'utf8')
    ) as string[]
  } catch {
    return []
  }
}

// lastmod for university hub and spec URLs comes from data/sitemap-lastmod.json,
// built from git history by scripts/build-sitemap-lastmod.mjs and kept current
// by its --check mode in .husky/pre-commit. It used to read statSync().mtime of
// the page-content JSON, but Vercel builds from a fresh checkout, so every file
// carried the build time: on 2026-11-12 all 330 dated university URLs said
// 2026-11-12. Google says an inaccurate lastmod can make it ignore lastmod
// across the whole site. A URL with no manifest entry gets no lastmod, which is
// correct; never fall back to today.
let LASTMOD: Record<string, string> | null = null
function getContentLastMod(path: string): string | undefined {
  if (LASTMOD === null) {
    try {
      LASTMOD = JSON.parse(readFileSync(join(process.cwd(), 'data', 'sitemap-lastmod.json'), 'utf8')) as Record<string, string>
    } catch {
      LASTMOD = {}
    }
  }
  const d = LASTMOD[path]
  return d || undefined
}


const BASE = 'https://edifyedu.in'

function loadValidUrls(): string[] {
  try {
    return JSON.parse(
      readFileSync(join(process.cwd(), 'lib', 'data', 'valid-urls.json'), 'utf8')
    ) as string[]
  } catch {
    console.warn('[sitemap] lib/data/valid-urls.json not found. Run: npm run build:urls')
    return []
  }
}

type Freq = MetadataRoute.Sitemap[0]['changeFrequency']

function urlMeta(path: string): { priority: number; freq: Freq } {
  if (path === '/')
    return { priority: 1.0, freq: 'daily' }

  if (path === '/universities' || path === '/programs' || path === '/compare')
    return { priority: 0.92, freq: 'weekly' }

  if (path.startsWith('/compare/'))
    return { priority: 0.80, freq: 'monthly' }

  if (path === '/blog' || path === '/guides')
    return { priority: 0.82, freq: 'daily' }

  if (path === '/coupons')
    return { priority: 0.85, freq: 'weekly' }

  if (path === '/about' || path === '/contact' || path === '/privacy-policy' || path === '/terms')
    return { priority: 0.50, freq: 'yearly' }

  // /programs/{prog}  (exactly 2 segments) — 100% indexed, keep high
  if (/^\/programs\/[^/]+$/.test(path))
    return { priority: 0.90, freq: 'weekly' }

  // /universities/{slug}  (2 segments)
  if (/^\/universities\/[^/]+$/.test(path))
    return { priority: 0.80, freq: 'monthly' }

  // /universities/{slug}/{prog}  (3 segments) — money pages
  if (/^\/universities\/[^/]+\/[^/]+$/.test(path))
    return { priority: 0.75, freq: 'monthly' }

  // /universities/{slug}/{prog}/{spec}  (4 segments) — only rich pages reach here
  if (/^\/universities\/[^/]+\/[^/]+\/[^/]+$/.test(path))
    return { priority: 0.70, freq: 'monthly' }

  return { priority: 0.65, freq: 'monthly' }
}

export default function sitemap(): MetadataRoute.Sitemap {

  // ── Registry pages from valid-urls.json ───────────────────────────────────
  // Filter out thin pages before building sitemap entries:
  //   1. /programs/{prog}/{spec} — all 598 removed (noindexed, 7.9% index rate)
  //   2. /universities/{id}/{prog}/{spec} — all ~2,123 included (index,follow since 2026-06-10)
  const registryPages: MetadataRoute.Sitemap = loadValidUrls()
    .filter(path => {
      // Remove /programs/{prog}/{spec} (3-segment program paths)
      if (/^\/programs\/[^/]+\/[^/]+$/.test(path)) return false

      // Task 5 (2026-08-19). /programs/{prog} hubs come in via valid-urls.json
      // and are filtered here against PROGRAMS_INDEX_ALLOWLIST so the sitemap
      // matches the per-page robots meta. The /programs index itself always
      // noindexes.
      //
      // This comment previously said "only /programs/mba earns its slot", which
      // stopped being true as the allowlist grew and was wrong by 2026-09-29,
      // when all ten hubs are allowed. It was read at face value that day and
      // produced a confidently wrong conclusion in the AI-citation work: that
      // nine of the ten comparison tables were invisible to crawlers. Read the
      // allowlist, not this comment.
      if (path === '/programs') return false
      if (/^\/programs\/[^/]+$/.test(path) && !shouldIndexProgramsPath(path)) return false

      // Mode-unverified universities (2026-08-31). Their per-page robots meta
      // is noindex via shouldIndexUniversity, so the sitemap must drop them too
      // or the two signals contradict each other.
      if (path.startsWith('/universities/')) {
        const uniSlug = path.split('/')[2]
        if (MODE_UNVERIFIED_UNIS.has(uniSlug)) return false
        // MBA C02: programme-level doubt (Shobhit MBA). The hub and its spec
        // pages are noindex via shouldIndexUniversity(id, program), so they
        // leave the sitemap too. The university profile and other hubs stay.
        const progSlug = path.split('/')[3]
        if (progSlug && !shouldIndexUniversity(uniSlug, progSlug)) return false
        // Programme-level gate (C04): the hub and its spec pages emit noindex.
        const progSeg = path.split('/')[3]
        if (progSeg && isProgrammeModeUnverified(uniSlug, PROG_SEG_LABEL[progSeg] ?? progSeg)) return false
        // MBA with no 2026-27 UGC-DEB online entitlement: the hub and spec pages
        // are noindex (lib/seo/mba-deb-gate.ts), so they leave the sitemap too.
        if (path.split('/')[3] === 'mba' && isMbaDebGated(uniSlug)) return false
        // MA per-subject DEB gate (lib/seo/ma-deb-subjects.ts): an MA hub with no
        // online register row, or an MA subject page with none, emits noindex.
        if (path.split('/')[3] === 'ma' && isMaPathNoindexed(path)) return false
      }

      // Remove MBA spec pages whose spec slug is a redirect source
      const specMatch = path.match(/^\/universities\/([^/]+)\/mba\/([^/]+)$/)
      if (specMatch) {
        if (NO_MBA_DATA_UNIS.has(specMatch[1])) return false
        if (REDIRECT_SPEC_SLUGS.has(specMatch[2])) return false
      }

      return true
    })
    .map(path => {
      const { priority, freq } = urlMeta(path)

      const lastModified = getContentLastMod(path)

      return {
        url: `${BASE}${path}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: freq,
        priority,
      }
    })

  // ── Tool pages (not in registry — hardcoded static) ───────────────────────
  const toolPages: MetadataRoute.Sitemap = [
    { url: `${BASE}/fees`,                     changeFrequency: 'weekly',  priority: 0.85 },
    { url: `${BASE}/tools`,                   changeFrequency: 'monthly', priority: 0.80 },
    { url: `${BASE}/tools/emi-calculator`,    changeFrequency: 'monthly', priority: 0.78 },
    { url: `${BASE}/tools/cgpa-calculator`,   changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/tools/percentage-to-gpa`, changeFrequency: 'monthly', priority: 0.72 },
    // CGPA value pages: long-tail "X.X cgpa in percentage" search targets.
    ...CGPA_VALUES.map(entry => ({
      url: `${BASE}/tools/cgpa-calculator/${entry.slug}`,
        changeFrequency: 'monthly' as const,
      priority: 0.70,
    })),
  ]

  // ── Blog posts ────────────────────────────────────────────────────────────
  // Blog slugs that redirect via middleware/next.config (canonical lives elsewhere)
  const BLOG_REDIRECT_SLUGS = new Set([
    'online-mba-vs-distance-mba-difference-2026',
  ])
  const blogPages: MetadataRoute.Sitemap = getPublishedPosts()
    .filter(post => !BLOG_REDIRECT_SLUGS.has(post.slug))
    .map(post => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }))

  // ── Coupon pages ──────────────────────────────────────────────────────────
  const couponPages: MetadataRoute.Sitemap = COUPON_PAGE_SLUGS.map(slug => ({
    url: `${BASE}/coupons/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  // ── Guides ────────────────────────────────────────────────────────────────
  const guidePages: MetadataRoute.Sitemap = GUIDES.map(guide => ({
    url: `${BASE}/guides/${guide.id}`,
    changeFrequency: 'monthly' as const,
    priority: 0.70,
  }))

  // ── Verify pages (static JSON built from Supabase — no dynamic import) ──────
  // Source: lib/data/verify-slugs.json (update with: npx tsx scripts/build-verify-slugs.ts)
  const verifyPages: MetadataRoute.Sitemap = loadVerifySlugs()
    .filter(slug => !MODE_UNVERIFIED_UNIS.has(slug))
    .map(slug => ({
    url: `${BASE}/verify/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  // ── Rescued program-spec pages (force-added, bypasses the registry filter) ──
  // These are /programs/{prog}/{spec} pages that were GSC-ranking before the
  // May 2026 noindex sweep. Their metadata is updated to output index,follow.
  const rescuedPages: MetadataRoute.Sitemap = RESCUED_PROGRAM_PATHS.map(path => ({
    url: `${BASE}${path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  return [...registryPages, ...toolPages, ...blogPages, ...couponPages, ...guidePages, ...verifyPages, ...rescuedPages]
}
