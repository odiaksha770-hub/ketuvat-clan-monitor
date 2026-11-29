import "server-only";
import {
  placeholderClan,
  placeholderCurrentWar,
  placeholderCwlGroup,
  placeholderDonationTrend,
  placeholderInsights,
  placeholderMembers,
  placeholderRaidSeasons,
  placeholderWarLog,
} from "./placeholder-data";
import type {
  CapitalRaidSeason,
  Clan,
  ClanMember,
  ClanMemberInsight,
  ClanWar,
  CwlGroup,
  DataSourceStatus,
  WarLogEntry,
} from "./types";

/**
 * Single data-access layer for the dashboard.
 *
 * Every function currently returns static placeholder data. To integrate the
 * official Clash of Clans API, replace each body with a server-side fetch to
 * the matching endpoint in `COC_ENDPOINTS` (see `./config.ts`) using a
 * `COC_API_TOKEN` environment variable. The return types already match the
 * API response shapes, so no UI component needs to change.
 */

export type MemberWithInsight = ClanMember & { insight: ClanMemberInsight };

export async function getDataSourceStatus(): Promise<DataSourceStatus> {
  return { mode: "placeholder", lastSyncedAt: null };
}

export async function getClan(): Promise<Clan> {
  return placeholderClan;
}

export async function getMembers(): Promise<ClanMember[]> {
  return placeholderMembers;
}

/** Requires snapshot storage (not provided by the API directly). */
export async function getMemberInsights(): Promise<ClanMemberInsight[]> {
  return placeholderInsights;
}

export async function getMembersWithInsights(): Promise<MemberWithInsight[]> {
  const [members, insights] = await Promise.all([getMembers(), getMemberInsights()]);
  const byTag = new Map(insights.map((insight) => [insight.tag, insight]));
  return members.flatMap((member) => {
    const insight = byTag.get(member.tag);
    return insight ? [{ ...member, insight }] : [];
  });
}

export async function getCurrentWar(): Promise<ClanWar> {
  return placeholderCurrentWar;
}

export async function getWarLog(): Promise<WarLogEntry[]> {
  return placeholderWarLog;
}

export async function getCwlGroup(): Promise<CwlGroup> {
  return placeholderCwlGroup;
}

export async function getCapitalRaidSeasons(): Promise<CapitalRaidSeason[]> {
  return placeholderRaidSeasons;
}

/** Requires snapshot storage (season donations reset monthly). */
export async function getDonationTrend() {
  return placeholderDonationTrend;
}
