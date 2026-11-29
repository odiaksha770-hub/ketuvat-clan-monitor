import { Medal, Swords, Trophy, Users } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DonationTrendChart } from "@/components/dashboard/charts";
import { Card, CardHeader, StatCard } from "@/components/ui/primitives";
import {
  ActivitySummaryCard,
  ClanProfileCard,
  CurrentWarCard,
  TopDonorsCard,
} from "@/components/sections/overview";
import { getClan, getCurrentWar, getDonationTrend } from "@/lib/coc/repository";
import { getScoredMembers } from "@/lib/scored-members";
import { formatNumber, formatPercent } from "@/lib/utils";

export default async function OverviewPage() {
  const [clan, war, members, donationTrend] = await Promise.all([
    getClan(),
    getCurrentWar(),
    getScoredMembers(),
    getDonationTrend(),
  ]);

  const totalWars = clan.warWins + clan.warLosses + clan.warTies;
  const winRate = (clan.warWins / totalWars) * 100;

  return (
    <>
      <PageHeader
        title="Ringkasan Klan"
        description="Gambaran umum kondisi KETUVAT TEAM: anggota, perang, donasi, dan aktivitas."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Anggota" value={`${clan.members}/50`} hint="Slot tersedia: 30" icon={Users} tone="info" />
        <StatCard label="Level Klan" value={clan.clanLevel} hint={`${formatNumber(clan.clanPoints)} poin klan`} icon={Medal} />
        <StatCard
          label="Kemenangan Perang"
          value={formatNumber(clan.warWins)}
          hint={`${formatPercent(winRate, 1)} tingkat menang`}
          icon={Trophy}
          tone="success"
        />
        <StatCard
          label="Rentetan Menang"
          value={clan.warWinStreak}
          hint={`${clan.warLosses} kalah · ${clan.warTies} seri`}
          icon={Swords}
          tone="danger"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <ClanProfileCard clan={clan} />
          <Card>
            <CardHeader title="Tren Donasi Mingguan" description="Total pasukan diberikan vs diterima musim ini" />
            <div className="px-3 py-4 sm:px-5">
              <DonationTrendChart data={donationTrend} />
            </div>
          </Card>
        </div>
        <div className="flex flex-col gap-6">
          <CurrentWarCard war={war} />
          <TopDonorsCard members={members} />
        </div>
      </div>

      <div className="mt-6">
        <ActivitySummaryCard members={members} />
      </div>
    </>
  );
}
