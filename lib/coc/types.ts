/**
 * Types mirror the official Clash of Clans API (https://developer.clashofclans.com)
 * so the placeholder repository can be swapped for real API calls without
 * changing the UI. Fields under `ClanMemberInsight` are NOT provided by the
 * API directly; they must be derived by storing periodic snapshots.
 */

export type ClanRole = "leader" | "coLeader" | "admin" | "member";

export type WarResult = "win" | "lose" | "tie";

export interface League {
  id: number;
  name: string;
}

export interface Clan {
  tag: string;
  name: string;
  description: string;
  type: "open" | "inviteOnly" | "closed";
  location: { id: number; name: string; countryCode: string };
  clanLevel: number;
  clanPoints: number;
  clanBuilderBasePoints: number;
  clanCapitalPoints: number;
  requiredTrophies: number;
  requiredTownhallLevel: number;
  warFrequency: string;
  warWinStreak: number;
  warWins: number;
  warTies: number;
  warLosses: number;
  isWarLogPublic: boolean;
  warLeague: League;
  capitalLeague: League;
  members: number;
  clanCapital: { capitalHallLevel: number; districts: CapitalDistrict[] };
}

export interface CapitalDistrict {
  id: number;
  name: string;
  districtHallLevel: number;
}

export interface ClanMember {
  tag: string;
  name: string;
  role: ClanRole;
  townHallLevel: number;
  expLevel: number;
  league: League;
  trophies: number;
  builderBaseTrophies: number;
  clanRank: number;
  donations: number;
  donationsReceived: number;
}

/** Derived metrics that require snapshot tracking on our side. */
export interface ClanMemberInsight {
  tag: string;
  lastActiveHoursAgo: number;
  warAttacksUsed: number;
  warAttacksAvailable: number;
  warStars: number;
  cwlAttacksUsed: number;
  cwlAttacksAvailable: number;
  cwlStars: number;
  capitalContributed: number;
  raidAttacksUsed: number;
  raidAttacksAvailable: number;
  raidLooted: number;
}

export interface WarClanSide {
  tag: string;
  name: string;
  clanLevel: number;
  attacks: number;
  stars: number;
  destructionPercentage: number;
}

export interface WarMemberAttack {
  tag: string;
  name: string;
  townhallLevel: number;
  mapPosition: number;
  attacks: { stars: number; destructionPercentage: number; defenderPosition: number }[];
}

export interface ClanWar {
  state: "notInWar" | "preparation" | "inWar" | "warEnded";
  teamSize: number;
  attacksPerMember: number;
  preparationStartTime: string;
  startTime: string;
  endTime: string;
  clan: WarClanSide;
  opponent: WarClanSide;
  members: WarMemberAttack[];
}

export interface WarLogEntry {
  result: WarResult;
  endTime: string;
  teamSize: number;
  clan: WarClanSide;
  opponent: WarClanSide;
}

export interface CwlRound {
  round: number;
  opponent: string;
  result: WarResult | "upcoming";
  stars: number;
  opponentStars: number;
  destruction: number;
}

export interface CwlGroupClan {
  tag: string;
  name: string;
  clanLevel: number;
  stars: number;
  destruction: number;
}

export interface CwlGroup {
  season: string;
  state: "preparation" | "inWar" | "ended";
  league: League;
  clans: CwlGroupClan[];
  rounds: CwlRound[];
}

export interface CapitalRaidSeason {
  startTime: string;
  endTime: string;
  capitalTotalLoot: number;
  raidsCompleted: number;
  totalAttacks: number;
  enemyDistrictsDestroyed: number;
  offensiveReward: number;
  defensiveReward: number;
}

export interface DataSourceStatus {
  mode: "placeholder" | "api";
  lastSyncedAt: string | null;
}
