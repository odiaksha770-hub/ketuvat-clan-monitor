import type { Metadata } from "next";
import { Castle, Coins, Hammer, Swords } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { RaidLootChart } from "@/components/dashboard/charts";
import { MemberIdentity } from "@/components/dashboard/member-cells";
import { Card, CardHeader, ProgressBar, StatCard, TableWrapper, Td, Th } from "@/components/ui/primitives";
import { getCapitalRaidSeasons, getClan } from "@/lib/coc/repository";
import { getScoredMembers } from "@/lib/scored-members";
import { formatDate, formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Ibu Kota Klan" };

const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "Asia/Jakarta" });

export default async function CapitalPage() {
  const [clan, seasons, members] = await Promise.all([getClan(), getCapitalRaidSeasons(), getScoredMembers()]);
  const latest = seasons[0];
  const contributors = [...members].sort((a, b) => b.insight.capitalContributed - a.insight.capitalContributed);
  const totalContributed = members.reduce((s, m) => s + m.insight.capitalContributed, 0);
  const raiders = members.filter((m) => m.insight.raidAttacksUsed > 0).length;
  const chartData = [...seasons].reverse().map((s) => ({ label: shortDate.format(new Date(s.startTime)), loot: s.capitalTotalLoot }));

  return (
    <>
      <PageHeader
        title="Ibu Kota Klan"
        description="Perkembangan distrik, hasil akhir pekan raid, dan kontribusi emas ibu kota anggota."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Balai Ibu Kota" value={`Level ${clan.clanCapital.capitalHallLevel}`} hint={clan.capitalLeague.name} icon={Castle} />
        <StatCard label="Poin Ibu Kota" value={formatNumber(clan.clanCapitalPoints)} hint="Trofi ibu kota" icon={Hammer} tone="info" />
        <StatCard
          label="Jarahan Terakhir"
          value={formatNumber(latest?.capitalTotalLoot ?? 0)}
          hint={latest ? `Raid ${formatDate(latest.startTime)}` : "Belum ada data"}
          icon={Coins}
          tone="warning"
        />
        <StatCard label="Peserta Raid" value={`${raiders}/${members.length}`} hint="Akhir pekan terakhir" icon={Swords} tone="success" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Jarahan Akhir Pekan Raid" description="Total emas ibu kota per musim raid" />
          <div className="px-3 py-4 sm:px-5">
            <RaidLootChart data={chartData} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Distrik" description={`${clan.clanCapital.districts.length} distrik terbuka`} />
          <ul className="flex flex-col gap-3 px-5 py-5">
            {clan.clanCapital.districts.map((d) => {
              const max = d.name === "Capital Peak" ? 10 : 5;
              return (
                <li key={d.id}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-medium">{d.name}</span>
                    <span className="text-muted tabular-nums">{`${d.districtHallLevel}/${max}`}</span>
                  </div>
                  <ProgressBar value={d.districtHallLevel} max={max} tone={d.districtHallLevel === max ? "success" : "primary"} label={`Level ${d.name}`} />
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Riwayat Akhir Pekan Raid" />
        <TableWrapper label="Riwayat akhir pekan raid">
          <thead>
            <tr>
              <Th>Periode</Th>
              <Th className="text-right">Jarahan</Th>
              <Th className="text-right">Raid Selesai</Th>
              <Th className="text-right">Serangan</Th>
              <Th className="text-right">Distrik Hancur</Th>
              <Th className="text-right">Medali Raid</Th>
            </tr>
          </thead>
          <tbody>
            {seasons.map((s) => (
              <tr key={s.startTime} className="hover:bg-surface-raised/40">
                <Td className="text-muted">{`${shortDate.format(new Date(s.startTime))} – ${formatDate(s.endTime)}`}</Td>
                <Td className="text-right font-medium tabular-nums">{formatNumber(s.capitalTotalLoot)}</Td>
                <Td className="text-right tabular-nums">{s.raidsCompleted}</Td>
                <Td className="text-right tabular-nums">{s.totalAttacks}</Td>
                <Td className="text-right tabular-nums">{s.enemyDistrictsDestroyed}</Td>
                <Td className="text-right tabular-nums text-muted">{formatNumber(s.offensiveReward + s.defensiveReward)}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Kontribusi Anggota" description={`Total ${formatNumber(totalContributed)} emas ibu kota disumbangkan`} />
        <TableWrapper label="Kontribusi ibu kota anggota">
          <thead>
            <tr>
              <Th>Anggota</Th>
              <Th className="text-right">Kontribusi</Th>
              <Th className="text-right">Serangan Raid</Th>
              <Th className="text-right">Jarahan Raid</Th>
            </tr>
          </thead>
          <tbody>
            {contributors.map((m) => (
              <tr key={m.tag} className="hover:bg-surface-raised/40">
                <Td>
                  <MemberIdentity name={m.name} tag={m.tag} townHallLevel={m.townHallLevel} />
                </Td>
                <Td className="text-right tabular-nums">{formatNumber(m.insight.capitalContributed)}</Td>
                <Td className="text-right tabular-nums">{`${m.insight.raidAttacksUsed}/${m.insight.raidAttacksAvailable}`}</Td>
                <Td className="text-right tabular-nums text-muted">{formatNumber(m.insight.raidLooted)}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      </Card>
    </>
  );
}
