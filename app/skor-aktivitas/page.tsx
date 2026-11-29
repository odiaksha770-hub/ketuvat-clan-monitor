import type { Metadata } from "next";
import { PageHeader } from "@/components/dashboard/page-header";
import { MemberIdentity } from "@/components/dashboard/member-cells";
import { Badge, Card, CardHeader, ProgressBar, TableWrapper, Td, Th } from "@/components/ui/primitives";
import { SCORE_WEIGHTS, getScoreTier } from "@/lib/activity-score";
import { getScoredMembers } from "@/lib/scored-members";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Skor Aktivitas" };

const TIERS = [
  { range: "80–100", score: 90 },
  { range: "60–79", score: 70 },
  { range: "40–59", score: 50 },
  { range: "20–39", score: 30 },
  { range: "0–19", score: 10 },
].map((t) => ({ ...t, tier: getScoreTier(t.score) }));

export default async function ActivityScorePage() {
  const members = await getScoredMembers();
  const tierCounts = new Map<string, number>();
  for (const m of members) tierCounts.set(m.score.tier.label, (tierCounts.get(m.score.tier.label) ?? 0) + 1);

  return (
    <>
      <PageHeader
        title="Skor Aktivitas"
        description="Skor gabungan 0–100 untuk menilai kontribusi setiap anggota secara adil dan konsisten."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Cara Perhitungan" description="Bobot setiap komponen dalam skor akhir" />
          <ul className="grid gap-4 px-5 py-5 sm:grid-cols-2">
            {SCORE_WEIGHTS.map((w) => (
              <li key={w.key} className="rounded-lg border bg-background/40 p-4">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-medium">{w.label}</p>
                  <p className="text-lg font-semibold text-primary tabular-nums">{w.max}</p>
                </div>
                <p className="mt-1 text-xs text-muted">{w.description}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Distribusi Tingkat" description={`${members.length} anggota dinilai`} />
          <ul className="flex flex-col gap-3 px-5 py-5">
            {TIERS.map(({ range, tier }) => (
              <li key={tier.label} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Badge tone={tier.tone}>{tier.label}</Badge>
                  <span className="text-xs text-subtle tabular-nums">{range}</span>
                </div>
                <span className="text-sm font-medium tabular-nums">{tierCounts.get(tier.label) ?? 0}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Peringkat Skor" description="Nilai tiap komponen ditampilkan sebagai poin / poin maksimal" />
        <TableWrapper label="Peringkat skor aktivitas anggota">
          <thead>
            <tr>
              <Th className="w-12">#</Th>
              <Th>Anggota</Th>
              {SCORE_WEIGHTS.map((w) => (
                <Th key={w.key} className="text-right">
                  {w.label}
                </Th>
              ))}
              <Th className="w-44">Skor</Th>
              <Th className="text-right">Tingkat</Th>
            </tr>
          </thead>
          <tbody>
            {members.map((m, i) => (
              <tr key={m.tag} className="hover:bg-surface-raised/40">
                <Td className="text-subtle tabular-nums">{i + 1}</Td>
                <Td>
                  <MemberIdentity name={m.name} tag={m.tag} townHallLevel={m.townHallLevel} />
                </Td>
                {SCORE_WEIGHTS.map((w) => {
                  const value = Math.round(m.score.breakdown[w.key]);
                  return (
                    <Td key={w.key} className={cn("text-right tabular-nums", value === 0 ? "text-danger" : "text-muted")}>
                      {`${value}/${w.max}`}
                    </Td>
                  );
                })}
                <Td>
                  <div className="flex items-center gap-3">
                    <span className="w-7 text-right font-semibold tabular-nums">{m.score.total}</span>
                    <ProgressBar value={m.score.total} tone={m.score.tier.tone} label={`Skor aktivitas ${m.name}`} />
                  </div>
                </Td>
                <Td className="text-right">
                  <Badge tone={m.score.tier.tone}>{m.score.tier.label}</Badge>
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      </Card>
    </>
  );
}
