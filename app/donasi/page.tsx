import type { Metadata } from "next";
import { ArrowDownToLine, ArrowUpFromLine, Scale, Users } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DonationTrendChart } from "@/components/dashboard/charts";
import { MemberIdentity, RoleBadge } from "@/components/dashboard/member-cells";
import {
  Badge,
  Card,
  CardHeader,
  ProgressBar,
  StatCard,
  TableWrapper,
  Td,
  Th,
  type Tone,
} from "@/components/ui/primitives";
import { getDonationTrend, getMembers } from "@/lib/coc/repository";
import { formatNumber, ratio } from "@/lib/utils";

export const metadata: Metadata = { title: "Donasi" };

function ratioTone(value: number): Tone {
  if (value >= 1.5) return "success";
  if (value >= 1) return "info";
  if (value >= 0.5) return "warning";
  return "danger";
}

export default async function DonationsPage() {
  const [members, trend] = await Promise.all([getMembers(), getDonationTrend()]);
  const sorted = [...members].sort((a, b) => b.donations - a.donations);
  const totalGiven = members.reduce((s, m) => s + m.donations, 0);
  const totalReceived = members.reduce((s, m) => s + m.donationsReceived, 0);
  const maxGiven = sorted[0]?.donations ?? 0;

  return (
    <>
      <PageHeader
        title="Donasi"
        description="Statistik donasi pasukan musim ini. Nilai donasi diatur ulang setiap awal musim."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Diberikan" value={formatNumber(totalGiven)} hint="Pasukan musim ini" icon={ArrowUpFromLine} />
        <StatCard label="Total Diterima" value={formatNumber(totalReceived)} hint="Pasukan musim ini" icon={ArrowDownToLine} tone="info" />
        <StatCard
          label="Rata-rata"
          value={formatNumber(Math.round(totalGiven / members.length))}
          hint="Donasi per anggota"
          icon={Users}
          tone="success"
        />
        <StatCard
          label="Rasio Klan"
          value={ratio(totalReceived, totalGiven).toLocaleString("id-ID", { maximumFractionDigits: 2 })}
          hint="Diberikan ÷ diterima"
          icon={Scale}
          tone="warning"
        />
      </div>

      <Card className="mt-6">
        <CardHeader title="Tren Donasi Mingguan" description="Akumulasi per minggu dalam musim berjalan" />
        <div className="px-3 py-4 sm:px-5">
          <DonationTrendChart data={trend} />
        </div>
      </Card>

      <Card className="mt-6">
        <CardHeader title="Peringkat Donatur" description="Diurutkan berdasarkan jumlah pasukan yang diberikan" />
        <TableWrapper label="Peringkat donasi anggota">
          <thead>
            <tr>
              <Th className="w-12">#</Th>
              <Th>Anggota</Th>
              <Th>Peran</Th>
              <Th className="w-48">Diberikan</Th>
              <Th className="text-right">Diterima</Th>
              <Th className="text-right">Rasio</Th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((m, i) => {
              const r = ratio(m.donationsReceived, m.donations);
              return (
                <tr key={m.tag} className="hover:bg-surface-raised/40">
                  <Td className="text-subtle tabular-nums">{i + 1}</Td>
                  <Td>
                    <MemberIdentity name={m.name} tag={m.tag} townHallLevel={m.townHallLevel} />
                  </Td>
                  <Td>
                    <RoleBadge role={m.role} />
                  </Td>
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-right tabular-nums">{formatNumber(m.donations)}</span>
                      <ProgressBar value={m.donations} max={maxGiven} label={`Donasi ${m.name}`} />
                    </div>
                  </Td>
                  <Td className="text-right tabular-nums text-muted">{formatNumber(m.donationsReceived)}</Td>
                  <Td className="text-right">
                    <Badge tone={ratioTone(r)}>
                      {r.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </Badge>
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
