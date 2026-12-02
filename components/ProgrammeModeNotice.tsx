// components/ProgrammeModeNotice.tsx
//
// Status note for a (university, programme) pair in
// lib/data/mode-unverified-programmes.json (C04, 2026-11-28). The page keeps
// rendering, noindexed, and this note says plainly what edifyedu.in could and
// could not confirm. CLAUDE.md: a university that is not UGC-DEB entitled for
// the programme gets a warning callout. Renders nothing for any other pair.
import { programmeModeStatus } from '@/lib/seo/mode-unverified'

export default function ProgrammeModeNotice({ uniId, program }: { uniId: string; program: string }) {
  const status = programmeModeStatus(uniId, program)
  if (!status) return null
  return (
    <div
      role="note"
      className="callout-warning rounded-xl p-5"
      style={{ border: '1px solid #ef4444', background: '#fef2f2' }}
    >
      <p className="font-bold mb-1" style={{ color: '#0f172a' }}>Online {program} status not confirmed</p>
      <p className="text-[15px] leading-relaxed" style={{ color: '#0f172a' }}>
        {status} Talk to our counsellor before you apply.
      </p>
    </div>
  )
}
