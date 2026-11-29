import "server-only";
import { computeActivityScore } from "@/lib/activity-score";
import { getMembersWithInsights } from "@/lib/coc/repository";

export async function getScoredMembers() {
  const members = await getMembersWithInsights();
  return members
    .map((member) => ({ ...member, score: computeActivityScore(member, member.insight) }))
    .sort((a, b) => b.score.total - a.score.total);
}

export type ScoredMember = Awaited<ReturnType<typeof getScoredMembers>>[number];
