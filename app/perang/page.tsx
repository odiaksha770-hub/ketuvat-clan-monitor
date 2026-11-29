import type { Metadata } from "next";
import { Flame, Percent, Star, Trophy } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { WarStarsChart } from "@/components/dashboard/charts";
import { CurrentWarCard } from "@/components/sections/overview";
import { Badge, Card, CardHeader, StatCard, TableWrapper, Td, Th, type Tone } from "@/components/ui/primitives";
import { getClan, getCurrentWar, getWarLog } from "@/lib/coc/repository";
import type { WarResult } from "@/lib/coc/types";
import { formatDate, formatNumber, formatPercent } from "@/lib/utils";

export const metadata: Metadata = { title: "Perang Klan" };

const RESULT_LABEL: Record<WarResult, { label: string; tone: Tone }> = {
  win: { label: "Menang", tone: "success" },
  lose: { label: "Kalah", tone: "danger" },
  tie: { label: "Seri", tone: "neutral" },
};

function Stars({ count, max = 3 }: { count: number; max?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${count} dari ${max} bintang`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={i < count ? "size-3.5 fill-primary text-primary" : "size-3.5 text-subtle/50"}
        />
      ))}
    </span>
  );
}

export default async function WarPage() {
  const [clan, war, log] = await Promise.all([getClan(), getCurrentWar(), getWarLog()]);
  const totalWars = clan.warWins + clan.warLosses + clan.warTies;
  const avgDestruction = log.reduce((s, w) => s + w.clan.destructionPercentage, 0) / log.length;
  const chartData = [...log]
    .slice(0, 8)
    .reverse()
    .map((w) => ({ label: w.opponent.name.split(" ")[0], ours: w.clan.stars, theirs: w.opponent.stars }));

  return (
    <>
      <PageHeader title="Perang Klan" description="Status perang berjalan, performa serangan anggota, dan riwayat perang." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Menang"
          value={formatNumber(clan.warWins)}
          hint={`dari ${formatNumber(totalWars)} perang`}
          icon={Trophy}
          tone="success"
        />
        <StatCard label="Rentetan" value={clan.warWinStreak} hint="Kemenangan berturut-turut" icon={Flame} tone="danger" />
        <StatCard
          label="Tingkat Menang"
          value={formatPercent((clan.warWins / totalWars) * 100, 1)}
          hint="Sepanjang waktu"
          icon={Percent}
          tone="info"
        />
        <StatCard
          label="Rata-rata Kehancuran"
          value={formatPercent(avgDestruction, 1)}
          hint={`${log.length} perang terakhir`}
          icon={Star}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <CurrentWarCard war={war} />
        <Card className="lg:col-span-2">
          <CardHeader title="Perbandingan Bintang" description="8 perang terakhir" />
          <div className="px-3 py-4 sm:px-5">
            <WarStarsChart data={chartData} />
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Serangan Anggota — Perang Saat Ini"
          description={`Melawan ${war.opponent.name} · berakhir ${formatDate(war.endTime)}`}
        />
        <TableWrapper label="Serangan anggota pada perang saat ini">
          <thead>
            <tr>
              <Th className="w-12">Pos</Th>
              <Th>Anggota</Th>
              <Th>Serangan 1</Th>
              <Th>Serangan 2</Th>
              <Th className="text-right">Status</Th>
            </tr>
          </thead>
          <tbody>
            {war.members.map((m) => {
              const remaining = war.attacksPerMember - m.attacks.length;
              return (
                <tr key={m.tag} className="hover:bg-surface-raised/40">
                  <Td className="text-subtle tabular-nums">{m.mapPosition}</Td>
                  <Td>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-xs text-subtle">{`TH ${m.townhallLevel}`}</p>
                  </Td>
                  {Array.from({ length: war.attacksPerMember }, (_, i) => {
                    const attack = m.attacks[i];
                    return (
                      <Td key={i}>
                        {attack ? (
                          <div className="flex items-center gap-2">
                            <Stars count={attack.stars} />
                            <span className="text-xs text-muted tabular-nums">
                              {`${attack.destructionPercentage}% · #${attack.defenderPosition}`}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-subtle">Belum menyerang</span>
                        )}
                      </Td>
                    );
                  })}
                  <Td className="text-right">
                    {remaining === 0 ? (
                      <Badge tone="success">Selesai</Badge>
                    ) : (
                      <Badge tone={remaining === war.attacksPerMember ? "danger" : "warning"}>
                        {`Sisa ${remaining}`}
                      </Badge>
                    )}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </TableWrapper>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Riwayat Perang" description="Log perang terbaru" />
        <TableWrapper label="Riwayat perang klan">
          <thead>
            <tr>
              <Th>Tanggal</Th>
              <Th>Lawan</Th>
              <Th>Ukuran</Th>
              <Th className="text-right">Bintang</Th>
              <Th className="text-right">Kehancuran</Th>
              <Th className="text-right">Hasil</Th>
            </tr>
          </thead>
          <tbody>
            {log.map((w) => {
              const result = RESULT_LABEL[w.result];
              return (
                <tr key={w.endTime} className="hover:bg-surface-raised/40">
                  <Td className="text-muted">{formatDate(w.endTime)}</Td>
                  <Td className="font-medium">{w.opponent.name}</Td>
                  <Td className="text-muted">{`${w.teamSize} vs ${w.teamSize}`}</Td>
                  <Td className="text-right tabular-nums">{`${w.clan.stars} – ${w.opponent.stars}`}</Td>
                  <Td className="text-right tabular-nums text-muted">
                    {`${formatPercent(w.clan.destructionPercentage, 1)} – ${formatPercent(w.opponent.destructionPercentage, 1)}`}
                  </Td>
                  <Td className="text-right">
                    <Badge tone={result.tone}>{result.label}</Badge>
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
