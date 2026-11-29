import type { ClanMember, ClanMemberInsight } from "@/lib/coc/types";

export const SCORE_WEIGHTS = [
  { key: "donations", label: "Donasi", max: 25, description: "Target 1.500 pasukan per musim" },
  { key: "war", label: "Perang Klan", max: 25, description: "Serangan terpakai dari 5 war terakhir" },
  { key: "cwl", label: "CWL", max: 15, description: "Serangan terpakai di musim CWL" },
  { key: "capital", label: "Ibu Kota", max: 20, description: "Serangan raid + kontribusi emas ibu kota" },
  { key: "presence", label: "Keaktifan", max: 15, description: "Perkiraan waktu terakhir aktif" },
] as const;

export type ScoreKey = (typeof SCORE_WEIGHTS)[number]["key"];
export type ScoreBreakdown = Record<ScoreKey, number>;

export type ScoreTier = {
  label: string;
  tone: "success" | "info" | "primary" | "warning" | "danger";
};

const DONATION_TARGET = 1500;
const CAPITAL_TARGET = 30000;

function clampRatio(value: number) {
  return Math.max(0, Math.min(1, value));
}

function presencePoints(hoursAgo: number) {
  if (hoursAgo <= 24) return 15;
  if (hoursAgo <= 48) return 10;
  if (hoursAgo <= 72) return 6;
  if (hoursAgo <= 120) return 3;
  return 0;
}

export function computeActivityScore(member: ClanMember, insight: ClanMemberInsight) {
  const breakdown: ScoreBreakdown = {
    donations: clampRatio(member.donations / DONATION_TARGET) * 25,
    war: clampRatio(insight.warAttacksUsed / insight.warAttacksAvailable) * 25,
    cwl: clampRatio(insight.cwlAttacksUsed / insight.cwlAttacksAvailable) * 15,
    capital:
      clampRatio(insight.raidAttacksUsed / insight.raidAttacksAvailable) * 12 +
      clampRatio(insight.capitalContributed / CAPITAL_TARGET) * 8,
    presence: presencePoints(insight.lastActiveHoursAgo),
  };

  const total = Math.round(Object.values(breakdown).reduce((sum, value) => sum + value, 0));
  return { total, breakdown, tier: getScoreTier(total) };
}

export function getScoreTier(score: number): ScoreTier {
  if (score >= 80) return { label: "Sangat Aktif", tone: "success" };
  if (score >= 60) return { label: "Aktif", tone: "info" };
  if (score >= 40) return { label: "Cukup", tone: "primary" };
  if (score >= 20) return { label: "Kurang Aktif", tone: "warning" };
  return { label: "Tidak Aktif", tone: "danger" };
}

export function describeLastActive(hoursAgo: number) {
  if (hoursAgo < 1) return "< 1 jam lalu";
  if (hoursAgo < 24) return `${hoursAgo} jam lalu`;
  const days = Math.floor(hoursAgo / 24);
  return `${days} hari lalu`;
}

export function getActivityStatus(hoursAgo: number) {
  if (hoursAgo <= 24) return { label: "Aktif", tone: "success" as const };
  if (hoursAgo <= 72) return { label: "Jarang", tone: "primary" as const };
  return { label: "Tidak Aktif", tone: "danger" as const };
}
