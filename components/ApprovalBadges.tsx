'use client'

/**
 * ApprovalBadges.tsx
 * Shared component that renders university approval logos with full names and sublabels.
 * Used across University detail page sidebar, Specialization page header, and University cards.
 */

import { bodyDebBasis } from '@/lib/seo/deb-basis'

interface ApprovalBadgesProps {
  approvals?: string[]
  naac?: string
  nirf?: number
  nirfMgt?: number
  nirfEng?: number
  // Year of the Engineering rank; printed in the pill when set (B3).
  nirfEngYear?: number
  // Edition of nirf and nirfMgt (B3 batch 2). Printed only when set.
  nirfYear?: number
  highlight?: string
  layout?: 'row' | 'column'  // row = horizontal (cards/spec page), column = vertical (sidebar)
  // When set and the university is in NOT_ON_DEB_REGISTER, the UGC DEB pill is
  // replaced by its recorded basis. Omitted: unchanged behaviour.
  universityId?: string
  // MBA C02: programme-level DEB doubt (lib/seo/mode-unverified.ts). The UGC DEB
  // pill then says the entitlement is unconfirmed instead of "Govt Approved".
  debUnconfirmed?: boolean
  // C03 QA F2: the programme the badges sit beside. An MBA DEB-gated
  // university (lib/seo/mba-deb-gate.ts) shows the gap, not "UGC DEB".
  program?: string
  // MA QA F2 (3 Dec 2026): an MA subject page passes its slug, so a subject with
  // no online register row (lib/seo/ma-deb-subjects.ts) shows a warning pill.
  // Ignored for every other programme (maDebBasis returns null off MA).
  specSlug?: string
}

interface BadgeDef {
  key: string
  logo: string
  name: string
  sub: string
  accentColor: string
  bgColor: string
}

const BADGE_DEFS: BadgeDef[] = [
  {
    key: 'UGC DEB',
    logo: '/logos/university_logos/ugc-deb.svg',
    name: 'UGC DEB',
    sub: 'Govt Approved',
    accentColor: '#1B4FBE',
    bgColor: '#EFF6FF',
  },
  {
    key: 'AICTE',
    logo: '/logos/university_logos/Aicte.webp',
    name: 'AICTE',
    sub: 'Tech Council',
    accentColor: '#D97706',
    bgColor: '#FFFBEB',
  },
  {
    key: 'NAAC',
    logo: '/logos/university_logos/NAAC.svg',
    name: 'NAAC',
    sub: 'Accredited',
    accentColor: '#15803D',
    bgColor: '#F0FDF4',
  },
  {
    key: 'NIRF',
    logo: '/logos/university_logos/NIRF.svg',
    name: 'NIRF',
    sub: 'Ranked',
    accentColor: '#9333EA',
    bgColor: '#FAF5FF',
  },
  {
    key: 'WES',
    logo: '/logos/university_logos/WES.svg',
    name: 'WES',
    sub: 'Intl. Recognized',
    accentColor: '#0891B2',
    bgColor: '#ECFEFF',
  },
  {
    key: 'AIU',
    logo: '/logos/university_logos/aiu.svg',
    name: 'AIU',
    sub: 'Recognized',
    accentColor: '#1B4FBE',
    bgColor: '#EFF6FF',
  },
  {
    key: 'QS',
    logo: '/logos/university_logos/qs-ranking.svg',
    name: 'QS Ranked',
    sub: 'Global Ranking',
    accentColor: '#B91C1C',
    bgColor: '#FFF1F2',
  },
]

function ApprovalPill({
  def,
  extraText,
  column,
  mark = '✓',
}: {
  def: BadgeDef
  extraText?: string
  column?: boolean
  // integ QA 2026-12-02: '!' for a status that is not an approval
  // ("online MBA not confirmed"), so it does not carry a green tick.
  mark?: string
}) {
  if (column) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 14px',
        background: '#ffffff',
        borderRadius: 10,
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        marginBottom: 8,
        border: `1px solid ${def.bgColor}`,
      }}>
        {/* Logo box */}
        <div style={{
          width: 44, height: 44, borderRadius: 8,
          background: def.bgColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {def.logo ? (
            <img
              src={def.logo}
              alt={def.name}
              style={{ maxWidth: 32, maxHeight: 32, objectFit: 'contain' }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          ) : <span style={{ fontSize: 18, color: def.accentColor }}>{mark}</span>}
        </div>
        {/* Text */}
        <div style={{ minWidth: 0 }}>
          <div style={{
            fontSize: 13, fontWeight: 800, color: '#0B1D35',
            lineHeight: 1.2, letterSpacing: '0.01em',
          }}>
            {def.name}{extraText ? ` ${extraText}` : ''}
          </div>
          <div style={{ fontSize: 11, color: def.accentColor, fontWeight: 600, marginTop: 1 }}>
            {def.sub}
          </div>
        </div>
        {/* Checkmark */}
        <svg style={{ marginLeft: 'auto', flexShrink: 0 }} width="18" height="18" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="10" fill={def.accentColor + '18'} />
          <path d="M6 10.5l2.5 2.5L14 8" stroke={def.accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    )
  }

  // Horizontal pill (row mode)
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      padding: '6px 12px 6px 8px',
      background: '#ffffff',
      borderRadius: 8,
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      border: '1px solid rgba(0,0,0,0.07)',
    }}>
      <div style={{
        width: 30, height: 30, borderRadius: 6,
        background: def.bgColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {def.logo ? (
          <img
            src={def.logo}
            alt={def.name}
            style={{ maxWidth: 22, maxHeight: 22, objectFit: 'contain' }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
        ) : <span style={{ fontSize: 14, color: def.accentColor }}>{mark}</span>}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: '#0B1D35', lineHeight: 1.1 }}>
          {def.name}{extraText ? ` ${extraText}` : ''}
        </div>
        <div style={{ fontSize: 9.5, color: def.accentColor, fontWeight: 600 }}>
          {def.sub}
        </div>
      </div>
    </div>
  )
}

export default function ApprovalBadges({
  approvals = [],
  naac,
  nirf,
  nirfMgt,
  nirfEng,
  nirfEngYear,
  nirfYear,
  highlight,
  layout = 'row',
  universityId,
  debUnconfirmed = false,
  program,
  specSlug,
}: ApprovalBadgesProps) {
  const isColumn = layout === 'column'

  // Determine which badges to show
  // AICTE applies only to deemed-to-be universities running online management programmes
  // under AICTE regulations. Most state private universities (e.g. Dayananda Sagar) are
  // NOT AICTE-approved for online MBA — UGC-DEB is the relevant regulator. Show this
  // badge only when 'AICTE' is explicitly present in the approvals array.
  const hasAICTE = approvals.some(a => a.startsWith('AICTE'))
  const hasWES   = approvals.some(a => a.startsWith('WES')) || (highlight?.includes('WES') ?? false)
  const hasAIU   = approvals.some(a => a.startsWith('AIU'))
  const hasQS    = approvals.some(a => a === 'QS')
  const hasNIRF  = nirf !== undefined && nirf > 0 && nirf < 200
  const hasNIRFM = nirfMgt !== undefined && nirfMgt > 0 && nirfMgt < 200
  const hasNIRFE = nirfEng !== undefined && nirfEng > 0 && nirfEng < 200
  // "Eng 2025" when the rank year is known, else "Eng" (B3).
  const engCategoryLabel = nirfEngYear ? `Eng ${nirfEngYear}` : 'Eng'
  const uniCategoryLabel = nirfYear ? `Uni ${nirfYear}` : 'Uni'
  const mgtCategoryLabel = nirfYear ? `Mgt ${nirfYear}` : 'Mgt'
  const hasNAAC  = naac && naac !== 'NA' && naac !== ''

  const container: React.CSSProperties = isColumn
    ? {}
    : { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }

  const ugcDef = BADGE_DEFS.find(d => d.key === 'UGC DEB')!
  // Hub and specialisation pages pass their programme and follow the
  // programme-level mode gate. The profile passes none and keeps the MBA-led
  // profile basis it printed before (integ QA 2026-12-02, Q-IG2).
  // Q-IG2 (2026-12-02): the profile also shows "online MBA not confirmed" where the programme
  // mode gate holds (DBAOU, Devi Ahilya), so it reads bodyDebBasis for the MBA too.
  const basis = program ? bodyDebBasis(universityId, program, specSlug) : bodyDebBasis(universityId, 'MBA')
  const aicteDef = BADGE_DEFS.find(d => d.key === 'AICTE')!
  const naacDef = BADGE_DEFS.find(d => d.key === 'NAAC')!
  const nirfDef = BADGE_DEFS.find(d => d.key === 'NIRF')!
  const wesDef = BADGE_DEFS.find(d => d.key === 'WES')!
  const aiuDef = BADGE_DEFS.find(d => d.key === 'AIU')!
  const qsDef = BADGE_DEFS.find(d => d.key === 'QS')!

  return (
    <div style={container}>
      {/* UGC DEB, unless the university is recorded as not on the DEB register
          (lib/seo/deb-basis.ts), in which case its stated UGC basis shows. */}
      {basis?.deliveryUnconfirmed
        // integ merge 2026-12-02: delivery doubt (C04 JSON) wins over C02's entitlement doubt.
        ? <ApprovalPill def={{ ...ugcDef, key: 'UGC basis', logo: '', name: basis.badge, sub: basis.badgeSub, accentColor: '#ef4444' }} column={isColumn} mark="!" />
        : debUnconfirmed
        ? <ApprovalPill def={{ ...ugcDef, sub: 'Entitlement unconfirmed' }} column={isColumn} />
        // Q-IF2 (2026-12-02): an MBA DEB gap (lib/seo/mba-deb-gate.ts) is a warning, not a tick.
        : basis && (basis as { debGap?: boolean }).debGap
        ? <ApprovalPill def={{ ...ugcDef, key: 'UGC basis', logo: '', name: basis.badge, sub: basis.badgeSub, accentColor: '#ef4444' }} column={isColumn} mark="!" />
        : basis
        ? <ApprovalPill def={{ ...ugcDef, key: 'UGC basis', logo: '', name: basis.badge, sub: basis.badgeSub }} column={isColumn} />
        : <ApprovalPill def={ugcDef} column={isColumn} />}

      {/* AICTE — only if explicitly approved (deemed-to-be unis with AICTE oversight) */}
      {hasAICTE && <ApprovalPill def={aicteDef} column={isColumn} />}

      {/* NAAC with grade */}
      {hasNAAC && <ApprovalPill def={naacDef} extraText={naac} column={isColumn} />}

      {/* NIRF with rank */}
      {hasNIRF && <ApprovalPill def={nirfDef} extraText={`(${uniCategoryLabel}) #${nirf}`} column={isColumn} />}
      {hasNIRFM && <ApprovalPill def={nirfDef} extraText={`(${mgtCategoryLabel}) #${nirfMgt}`} column={isColumn} />}
      {hasNIRFE && <ApprovalPill def={nirfDef} extraText={`(${engCategoryLabel}) #${nirfEng}`} column={isColumn} />}

      {/* WES */}
      {hasWES && <ApprovalPill def={wesDef} column={isColumn} />}

      {/* AIU */}
      {hasAIU && <ApprovalPill def={aiuDef} column={isColumn} />}

      {/* QS */}
      {hasQS && <ApprovalPill def={qsDef} column={isColumn} />}

      {/* Any additional approvals not covered by the known badge definitions */}
      {approvals.filter(a => {
        const au = a.toUpperCase()
        return !au.startsWith('UGC') && !au.startsWith('AICTE') && !au.startsWith('NAAC') &&
               !au.startsWith('NIRF') && !au.startsWith('WES') && !au.startsWith('AIU') &&
               au !== 'QS'
      }).map(a => isColumn ? (
        <div key={a} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '10px 14px', background: '#ffffff', borderRadius: 10,
          boxShadow: '0 1px 4px rgba(0,0,0,0.08)', marginBottom: 8,
          border: '1px solid #F1F5F9',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 8, background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 18 }}>✓</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#0B1D35' }}>{a}</div>
          <svg style={{ marginLeft: 'auto', flexShrink: 0 }} width="18" height="18" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="10" fill="#15803D18" />
            <path d="M6 10.5l2.5 2.5L14 8" stroke="#15803D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <div key={a} style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '6px 12px', background: '#ffffff', borderRadius: 8,
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.07)',
          fontSize: 11, fontWeight: 800, color: '#0B1D35',
        }}>
          <span style={{ color: '#15803D' }}>✓</span> {a}
        </div>
      ))}
    </div>
  )
}
