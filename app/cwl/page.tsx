import type { Metadata } from "next";
import { Award, ListOrdered, Medal, Star } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { MemberIdentity } from "@/components/dashboard/member-cells";
import { Badge, Card, CardHeader, ProgressBar, StatCard, TableWrapper, Td, Th, type Tone } from "@/components/ui/primitives";
import { getCwlGroup } from "@/lib/coc/repository";
import type { CwlRound } from "@/lib/coc/types";
import { CLAN_TAG } from "@/lib/coc/config";
import { getScoredMembers } from "@/lib/scored-members";
import { cn, formatNumber, formatPercent } from "@/lib/utils";

export const metadata: Metadata = { title: "CWL" };

const ROUND_RESULT: Record<CwlRound["result"], { label: string; tone: Tone }> = {
  win: { label: "Menang", tone: "success" },
  lose: { label: "Kalah", tone: "danger" },
  tie: { label: "Seri", tone: "neutral" },
  upcoming: { label: "Mendatang", tone: "info" },
};

const STATE_LABEL = { preparation: "Persiapan", inWar: "Berlangsung", ended: "Selesai" } as const;

function formatSeason(season: string) {
  const [year, month] = season.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(
    new Date(Date.UTC(year, month - 1, 15)),
  );
}

export default async function CwlPage() {
  const [group, members] = await Promise.all([getCwlGroup(), getScoredMembers()]);
  const standings = [...group.clans].sort((a, b) => b.stars - a.stars || b.destruction - a.destruction);
  const position = standings.findIndex((c) => c.tag === CLAN_TAG) + 1;
  const ours = standings[position - 1];
  const wins = group.rounds.filter((r) => r.result === "win").length;
  const cwlMembers = members
    .filter((m) => m.insight.cwlAttacksAvailable > 0)
    .sort((a, b) => b.insight.cwlStars - a.insight.cwlStars);

  return (
    <>
      <PageHeader
        title="Liga Perang Klan (CWL)"
        description={`Musim ${formatSeason(group.season)} · ${group.league.name}`}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Peringkat" value={`#${position}`} hint={`dari ${group.clans.length} klan`} icon={ListOrdered} />
        <StatCard label="Total Bintang" value={ours?.stars ?? 0} hint={`${group.rounds.length} ronde`} icon={Star} tone="info" />
        <StatCard label="Kemenangan" value={`${wins}/${group.rounds.length}`} hint="Ronde dimenangkan" icon={Medal} tone="success" />
        <StatCard label="Status" value={STATE_LABEL[group.state]} hint={group.league.name} icon={Award} tone="warning" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Klasemen Grup" description="Berdasarkan bintang, lalu total kehancuran" />
          <ol className="flex flex-col">
            {standings.map((c, i) => {
              const isUs = c.tag === CLAN_TAG;
              return (
                <li
                  key={c.tag}
                  className={cn(
                    "flex items-center gap-4 border-b border-border/60 px-5 py-3 last:border-b-0",
                    isUs && "bg-primary/5",
                  )}
                >
                  <span className={cn("w-5 text-sm font-semibold tabular-nums", i < 2 ? "text-success" : i >= 6 ? "text-danger" : "text-subtle")}>
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={cn("truncate text-sm", isUs ? "font-semibold text-primary" : "font-medium")}>{c.name}</p>
                    <p className="text-xs text-subtle">{`Level ${c.clanLevel} · ${formatNumber(c.destruction)}% kehancuran`}</p>
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold tabular-nums">
                    <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
                    {c.stars}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="border-t px-5 py-3 text-xs text-subtle">
            <span className="text-success">Hijau</span>: zona promosi · <span className="text-danger">Merah</span>: zona degradasi
          </p>
        </Card>

        <Card>
          <CardHeader title="Hasil per Ronde" description="15 vs 15 · 1 serangan per anggota" />
          <ul className="flex flex-col">
            {group.rounds.map((r) => {
              const result = ROUND_RESULT[r.result];
              return (
                <li key={r.round} className="flex items-center gap-4 border-b border-border/60 px-5 py-3 last:border-b-0">
                  <span className="w-14 text-xs font-medium text-subtle">{`Ronde ${r.round}`}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{r.opponent}</p>
                    <p className="text-xs text-muted tabular-nums">{`${r.stars} – ${r.opponentStars} bintang · ${formatPercent(r.destruction, 1)}`}</p>
                  </div>
                  <Badge tone={result.tone}>{result.label}</Badge>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Performa Anggota CWL" description="Anggota yang terdaftar di roster musim ini" />
        <TableWrapper label="Performa anggota di CWL">
          <thead>
            <tr>
              <Th>Anggota</Th>
              <Th className="w-56">Serangan</Th>
              <Th className="text-right">Bintang</Th>
              <Th className="text-right">Rata-rata</Th>
            </tr>
          </thead>
          <tbody>
            {cwlMembers.map((m) => {
              const { cwlAttacksUsed: used, cwlAttacksAvailable: avail, cwlStars } = m.insight;
              return (
                <tr key={m.tag} className="hover:bg-surface-raised/40">
                  <Td>
                    <MemberIdentity name={m.name} tag={m.tag} townHallLevel={m.townHallLevel} />
                  </Td>
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="w-8 tabular-nums">{`${used}/${avail}`}</span>
                      <ProgressBar value={used} max={avail} tone={used === avail ? "success" : "warning"} label={`Serangan CWL ${m.name}`} />
                    </div>
                  </Td>
                  <Td className="text-right tabular-nums">{cwlStars}</Td>
                  <Td className="text-right tabular-nums text-muted">
                    {used ? (cwlStars / used).toLocaleString("id-ID", { maximumFractionDigits: 2 }) : "–"}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </TableWrapper>
      </Card>
    </>
  );
}
