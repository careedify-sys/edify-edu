// Specialisation counts held in page heads (meta, og and twitter descriptions).
//
// C00 (2026-11-28) removed Sharda's Strategic HRM entry, because the portal
// lists it only as a Semester 3 course inside "HR and People Analytics". That
// dropped the hub head from "6+" to "5+" and the profile head from "15+" to
// "14+". The portal prints "7 specializations" (shardaonline.ai/programs/
// sharda/mba/, read 2 Dec 2026), so "6+" was still true and the lower count
// went below the official one (QA 2026-11-28-mba-facts-c00-premerge.md F2).
// The heads keep their origin/main count until our list matches the portal.
//
// A frozen count must never be higher than the count the university prints.

export interface SpecCountHeadFreeze {
  /** count printed in the MBA hub head */
  mba?: number
  /** total printed in the university profile head */
  profile?: number
}

export const SPEC_COUNT_HEAD_FREEZE: Record<string, SpecCountHeadFreeze> = {
  // Q-IG5 (2026-12-02): shardaonline.ai/programs/sharda/mba/ prints "7 Specialisations"
  // (the "8" tile counts virtual labs). The MBA hub count follows it; the profile total stays 15.
  'sharda-university-online': { mba: 7, profile: 15 },
}

export function frozenMbaSpecCount(id: string): number | undefined {
  return SPEC_COUNT_HEAD_FREEZE[id]?.mba
}

export function frozenProfileSpecCount(id: string): number | undefined {
  return SPEC_COUNT_HEAD_FREEZE[id]?.profile
}
