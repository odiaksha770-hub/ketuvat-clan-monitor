/**
 * Static placeholder data for layout development only.
 * Values are fixed snapshots and do not change over time.
 * Replace via `lib/coc/repository.ts` once the official API is connected.
 */
import type {
  CapitalRaidSeason,
  Clan,
  ClanMember,
  ClanMemberInsight,
  ClanRole,
  ClanWar,
  CwlGroup,
  WarLogEntry,
} from "./types";
import { CLAN_NAME, CLAN_TAG } from "./config";

const LEAGUES = {
  legend: { id: 29000022, name: "Legend League" },
  titan1: { id: 29000021, name: "Titan League I" },
  titan2: { id: 29000020, name: "Titan League II" },
  champ1: { id: 29000018, name: "Champion League I" },
  champ2: { id: 29000017, name: "Champion League II" },
  master1: { id: 29000015, name: "Master League I" },
  master2: { id: 29000014, name: "Master League II" },
  crystal1: { id: 29000012, name: "Crystal League I" },
  crystal3: { id: 29000010, name: "Crystal League III" },
  gold1: { id: 29000009, name: "Gold League I" },
} as const;

export const placeholderClan: Clan = {
  tag: CLAN_TAG,
  name: CLAN_NAME,
  description:
    "Klan aktif Indonesia. Wajib war & CWL, donasi lancar, raid tiap akhir pekan. Saling menghargai!",
  type: "inviteOnly",
  location: { id: 32000113, name: "Indonesia", countryCode: "ID" },
  clanLevel: 18,
  clanPoints: 42315,
  clanBuilderBasePoints: 31870,
  clanCapitalPoints: 3125,
  requiredTrophies: 2400,
  requiredTownhallLevel: 11,
  warFrequency: "always",
  warWinStreak: 4,
  warWins: 312,
  warTies: 9,
  warLosses: 118,
  isWarLogPublic: true,
  warLeague: { id: 48000015, name: "Crystal League I" },
  capitalLeague: { id: 85000013, name: "Master League II" },
  members: 20,
  clanCapital: {
    capitalHallLevel: 8,
    districts: [
      { id: 70000000, name: "Capital Peak", districtHallLevel: 8 },
      { id: 70000001, name: "Barbarian Camp", districtHallLevel: 5 },
      { id: 70000002, name: "Wizard Valley", districtHallLevel: 5 },
      { id: 70000003, name: "Balloon Lagoon", districtHallLevel: 4 },
      { id: 70000004, name: "Builder's Workshop", districtHallLevel: 4 },
      { id: 70000005, name: "Dragon Cliffs", districtHallLevel: 4 },
      { id: 70000006, name: "Golem Quarry", districtHallLevel: 3 },
      { id: 70000007, name: "Skeleton Park", districtHallLevel: 3 },
      { id: 70000008, name: "Goblin Mines", districtHallLevel: 2 },
    ],
  },
};

type MemberRow = [
  tag: string,
  name: string,
  role: ClanRole,
  th: number,
  exp: number,
  league: keyof typeof LEAGUES,
  trophies: number,
  bbTrophies: number,
  donations: number,
  received: number,
];

const memberRows: MemberRow[] = [
  ["#9QLPY2RU0", "Raka Pratama", "leader", 16, 248, "legend", 5210, 5130, 3120, 1480],
  ["#2YJ8VRLCQ", "Dimas Ketuvat", "coLeader", 16, 231, "titan1", 4890, 4870, 2875, 1320],
  ["#L0QC9G8PJ", "Sari Wulandari", "coLeader", 15, 214, "titan2", 4560, 4410, 2410, 1650],
  ["#8UGRVJ2YL", "Bayu Nugroho", "admin", 15, 205, "champ1", 4120, 4020, 1980, 1210],
  ["#P2CQ8LU9V", "Ardi Saputra", "admin", 15, 198, "champ1", 4015, 3890, 1745, 1390],
  ["#Y9VJLQ0R2", "Fajar Ramadhan", "admin", 14, 186, "champ2", 3720, 3650, 1520, 980],
  ["#QR8L2J0YU", "Nadia Putri", "member", 14, 179, "champ2", 3610, 3420, 1310, 1105],
  ["#GJ09YLPC8", "Rizky Hidayat", "member", 14, 173, "master1", 3395, 3510, 1185, 1240],
  ["#UPLQ82GV9", "Yoga Permana", "member", 13, 162, "master1", 3240, 3080, 960, 1020],
  ["#2LPRQ0J8C", "Indra Kusuma", "member", 13, 158, "master2", 3105, 2990, 845, 870],
  ["#CYQ8R29LJ", "Teguh Wibowo", "member", 13, 151, "master2", 2980, 3120, 720, 1130],
  ["#V0G2JPLQ8", "Lina Marlina", "member", 12, 143, "crystal1", 2810, 2760, 655, 690],
  ["#J8QYL2C0R", "Agus Salim", "member", 12, 139, "crystal1", 2745, 2840, 410, 980],
  ["#R2V9QJL8P", "Wahyu Santoso", "member", 12, 134, "crystal1", 2690, 2610, 385, 720],
  ["#LQ0P8Y2GU", "Putra Bangsa", "member", 11, 126, "crystal3", 2540, 2480, 290, 610],
  ["#9C2RJLQ0Y", "Eko Prasetyo", "member", 11, 121, "crystal3", 2475, 2390, 180, 540],
  ["#Q8JYPL2V0", "Gilang Ramadhan", "member", 11, 114, "crystal3", 2430, 2200, 145, 495],
  ["#08LRQJYC2", "Hendra Gunawan", "member", 11, 109, "gold1", 2405, 2150, 60, 380],
  ["#YGL20QJP9", "Cahya Lestari", "member", 11, 102, "gold1", 2410, 2010, 35, 310],
  ["#P0Y9L8QJ2", "Bima Sakti", "member", 11, 97, "gold1", 2400, 1980, 0, 120],
];

export const placeholderMembers: ClanMember[] = memberRows.map(
  ([tag, name, role, th, exp, league, trophies, bb, donations, received], i) => ({
    tag,
    name,
    role,
    townHallLevel: th,
    expLevel: exp,
    league: LEAGUES[league],
    trophies,
    builderBaseTrophies: bb,
    clanRank: i + 1,
    donations,
    donationsReceived: received,
  }),
);

type InsightRow = [
  lastActiveH: number,
  warUsed: number,
  warStars: number,
  cwlUsed: number,
  cwlStars: number,
  capital: number,
  raidUsed: number,
  raidLoot: number,
];

/** War: 10 available (last 5 wars). CWL: 7 available. Raid: 6 available. */
const insightRows: InsightRow[] = [
  [1, 10, 27, 7, 19, 48500, 6, 26400],
  [2, 10, 25, 7, 18, 42100, 6, 25100],
  [3, 10, 24, 7, 17, 38900, 6, 24300],
  [5, 9, 22, 6, 15, 31200, 6, 22800],
  [4, 10, 23, 7, 16, 29800, 6, 22150],
  [8, 9, 20, 6, 14, 26400, 6, 21400],
  [6, 8, 19, 6, 14, 22100, 5, 18350],
  [12, 8, 18, 5, 12, 20500, 6, 19900],
  [10, 8, 17, 5, 11, 18700, 5, 16200],
  [15, 7, 15, 5, 10, 15300, 5, 15100],
  [20, 6, 13, 4, 9, 13900, 5, 14600],
  [26, 6, 12, 4, 8, 11200, 4, 11800],
  [30, 5, 10, 3, 6, 9600, 4, 10900],
  [38, 5, 9, 3, 6, 8100, 4, 10300],
  [44, 4, 7, 2, 4, 6400, 3, 7600],
  [52, 3, 6, 2, 3, 4900, 3, 7100],
  [68, 2, 4, 1, 2, 3200, 2, 4300],
  [80, 2, 3, 0, 0, 1800, 1, 2100],
  [110, 1, 2, 0, 0, 900, 1, 1900],
  [168, 0, 0, 0, 0, 0, 0, 0],
];

export const placeholderInsights: ClanMemberInsight[] = insightRows.map(
  ([lastActive, warUsed, warStars, cwlUsed, cwlStars, capital, raidUsed, raidLoot], i) => ({
    tag: memberRows[i][0],
    lastActiveHoursAgo: lastActive,
    warAttacksUsed: warUsed,
    warAttacksAvailable: 10,
    warStars,
    cwlAttacksUsed: cwlUsed,
    cwlAttacksAvailable: 7,
    cwlStars,
    capitalContributed: capital,
    raidAttacksUsed: raidUsed,
    raidAttacksAvailable: 6,
    raidLooted: raidLoot,
  }),
);

const warAttackRows: [number, number, number][][] = [
  [[3, 100, 1], [3, 100, 3]],
  [[3, 100, 2], [2, 92, 4]],
  [[2, 88, 3], [3, 100, 5]],
  [[3, 100, 4], [3, 100, 6]],
  [[2, 79, 5]],
  [[3, 100, 6], [2, 85, 7]],
  [[3, 100, 7]],
  [[2, 94, 8], [3, 100, 9]],
  [[3, 100, 9]],
  [[1, 61, 10], [2, 82, 11]],
  [[3, 100, 11]],
  [],
  [[2, 76, 13]],
  [[3, 100, 14]],
  [],
];

export const placeholderCurrentWar: ClanWar = {
  state: "inWar",
  teamSize: 15,
  attacksPerMember: 2,
  preparationStartTime: "2026-11-28T08:00:00.000Z",
  startTime: "2026-11-29T08:00:00.000Z",
  endTime: "2026-11-30T08:00:00.000Z",
  clan: {
    tag: CLAN_TAG,
    name: CLAN_NAME,
    clanLevel: 18,
    attacks: 20,
    stars: 35,
    destructionPercentage: 78.4,
  },
  opponent: {
    tag: "#2PYL9QRJ8",
    name: "Garuda Nusantara",
    clanLevel: 17,
    attacks: 22,
    stars: 33,
    destructionPercentage: 74.9,
  },
  members: placeholderMembers.slice(0, 15).map((m, i) => ({
    tag: m.tag,
    name: m.name,
    townhallLevel: m.townHallLevel,
    mapPosition: i + 1,
    attacks: warAttackRows[i].map(([stars, destructionPercentage, defenderPosition]) => ({
      stars,
      destructionPercentage,
      defenderPosition,
    })),
  })),
};

const warLogRows: [string, "win" | "lose" | "tie", number, number, number, number, number][] = [
  ["Pejuang Jawa", "win", 15, 41, 36, 93.1, 86.4],
  ["Borneo Warriors", "win", 15, 39, 37, 89.7, 87.2],
  ["Elang Sakti", "win", 20, 52, 48, 88.5, 84.0],
  ["Laskar Pelangi", "win", 15, 40, 33, 91.2, 80.6],
  ["Satria Muda", "lose", 15, 34, 38, 80.4, 88.9],
  ["Macan Asia", "win", 20, 55, 51, 90.8, 86.3],
  ["Bintang Timur", "tie", 15, 37, 37, 85.0, 85.0],
  ["Rajawali ID", "lose", 15, 33, 40, 78.6, 92.4],
];

export const placeholderWarLog: WarLogEntry[] = warLogRows.map(
  ([opponent, result, size, stars, oppStars, destr, oppDestr], i) => ({
    result,
    endTime: new Date(Date.UTC(2026, 10, 27 - i * 2, 8)).toISOString(),
    teamSize: size,
    clan: {
      tag: CLAN_TAG,
      name: CLAN_NAME,
      clanLevel: 18,
      attacks: size * 2 - (result === "lose" ? 4 : 2),
      stars,
      destructionPercentage: destr,
    },
    opponent: {
      tag: `#OPP${i}`,
      name: opponent,
      clanLevel: 16 + (i % 3),
      attacks: size * 2 - 3,
      stars: oppStars,
      destructionPercentage: oppDestr,
    },
  }),
);

export const placeholderCwlGroup: CwlGroup = {
  season: "2026-11",
  state: "ended",
  league: { id: 48000015, name: "Crystal League I" },
  clans: [
    { tag: "#29LQ0PJ8V", name: "Nusantara Elite", clanLevel: 20, stars: 172, destruction: 4410 },
    { tag: CLAN_TAG, name: CLAN_NAME, clanLevel: 18, stars: 165, destruction: 4285 },
    { tag: "#PJ2L8QYC0", name: "Garuda Nusantara", clanLevel: 17, stars: 158, destruction: 4190 },
    { tag: "#Q2Y0LJ9RP", name: "Bintang Timur", clanLevel: 16, stars: 150, destruction: 4050 },
    { tag: "#8LJP0QYV2", name: "Macan Asia", clanLevel: 17, stars: 144, destruction: 3980 },
    { tag: "#L9QP2RJ0Y", name: "Pejuang Jawa", clanLevel: 15, stars: 137, destruction: 3870 },
    { tag: "#Y0QLJ2P8C", name: "Rajawali ID", clanLevel: 16, stars: 129, destruction: 3720 },
    { tag: "#2RJQ8L0PY", name: "Borneo Warriors", clanLevel: 14, stars: 118, destruction: 3555 },
  ],
  rounds: [
    { round: 1, opponent: "Pejuang Jawa", result: "win", stars: 25, opponentStars: 20, destruction: 92.4 },
    { round: 2, opponent: "Nusantara Elite", result: "lose", stars: 21, opponentStars: 24, destruction: 84.1 },
    { round: 3, opponent: "Borneo Warriors", result: "win", stars: 27, opponentStars: 17, destruction: 95.8 },
    { round: 4, opponent: "Macan Asia", result: "win", stars: 24, opponentStars: 21, destruction: 90.3 },
    { round: 5, opponent: "Garuda Nusantara", result: "tie", stars: 22, opponentStars: 22, destruction: 87.6 },
    { round: 6, opponent: "Rajawali ID", result: "win", stars: 25, opponentStars: 19, destruction: 93.0 },
    { round: 7, opponent: "Bintang Timur", result: "win", stars: 21, opponentStars: 18, destruction: 88.2 },
  ],
};

const raidRows: [string, number, number, number, number, number, number][] = [
  ["2026-11-27", 312450, 6, 112, 41, 1785, 420],
  ["2026-11-20", 298300, 5, 108, 38, 1690, 395],
  ["2026-11-13", 305900, 6, 115, 40, 1740, 410],
  ["2026-11-06", 276150, 5, 103, 35, 1580, 380],
  ["2026-10-30", 289700, 5, 106, 37, 1640, 360],
  ["2026-10-23", 264800, 4, 98, 33, 1510, 405],
];

export const placeholderRaidSeasons: CapitalRaidSeason[] = raidRows.map(
  ([start, loot, raids, attacks, districts, off, def]) => {
    const startDate = new Date(`${start}T07:00:00.000Z`);
    const endDate = new Date(startDate.getTime() + 3 * 24 * 60 * 60 * 1000);
    return {
      startTime: startDate.toISOString(),
      endTime: endDate.toISOString(),
      capitalTotalLoot: loot,
      raidsCompleted: raids,
      totalAttacks: attacks,
      enemyDistrictsDestroyed: districts,
      offensiveReward: off,
      defensiveReward: def,
    };
  },
);

/** Weekly donation totals for the current season (static sample). */
export const placeholderDonationTrend = [
  { week: "Minggu 1", given: 5120, received: 4420 },
  { week: "Minggu 2", given: 4980, received: 4310 },
  { week: "Minggu 3", given: 5890, received: 4830 },
  { week: "Minggu 4", given: 4840, received: 4680 },
];
