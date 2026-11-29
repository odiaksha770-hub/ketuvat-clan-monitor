import type { Metadata } from "next";
import { Clock, UserCheck, UserMinus, UserX } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { MemberIdentity, RoleBadge } from "@/components/dashboard/member-cells";
import { Badge, Card, CardHeader, StatCard, TableWrapper, Td, Th } from "@/components/ui/primitives";
import { describeLastActive, getActivityStatus } from "@/lib/activity-score";
import { getScoredMembers } from "@/lib/scored-members";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Aktivitas Anggota" };

export default async function ActivityPage() {
  const members = (await getScoredMembers()).sort(
    (a, b) => a.insight.lastActiveHoursAgo - b.insight.lastActiveHoursAgo,
  );
  const count = (tone: string) =>
    members.filter((m) => getActivityStatus(m.insight.lastActiveHoursAgo).tone === tone).length;
  const avgHours = Math.round(
    members.reduce((s, m) => s + m.insight.lastActiveHoursAgo, 0) / members.length,
  );

  return (
    <>
      <PageHeader
        title="Aktivitas Anggota"
        description="Pantau kapan anggota terakhir aktif serta partisipasi mereka di perang dan raid."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Aktif" value={count("success")} hint="Aktif dalam 24 jam" icon={UserCheck} tone="success" />
        <StatCard label="Jarang" value={count("primary")} hint="Aktif 1–3 hari lalu" icon={UserMinus} />
        <StatCard label="Tidak Aktif" value={count("danger")} hint="Lebih dari 3 hari" icon={UserX} tone="danger" />
        <StatCard label="Rata-rata" value={`${avgHours} jam`} hint="Sejak terakhir aktif" icon={Clock} tone="info" />
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Daftar Anggota"
          description="Waktu aktif diperkirakan dari perubahan statistik antar sinkronisasi (memerlukan penyimpanan snapshot)."
        />
        <TableWrapper label="Aktivitas anggota klan">
          <thead>
            <tr>
              <Th>Anggota</Th>
              <Th>Peran</Th>
              <Th>Terakhir Aktif</Th>
              <Th>Status</Th>
              <Th className="text-right">Serangan Perang</Th>
              <Th className="text-right">Serangan Raid</Th>
              <Th className="text-right">Trofi</Th>
            </tr>
          </thead>
          <tbody>
            {members.map((m) => {
              const status = getActivityStatus(m.insight.lastActiveHoursAgo);
              return (
                <tr key={m.tag} className="hover:bg-surface-raised/40">
                  <Td>
                    <MemberIdentity name={m.name} tag={m.tag} townHallLevel={m.townHallLevel} />
                  </Td>
                  <Td>
                    <RoleBadge role={m.role} />
                  </Td>
                  <Td className="text-muted">{describeLastActive(m.insight.lastActiveHoursAgo)}</Td>
                  <Td>
                    <Badge tone={status.tone}>{status.label}</Badge>
                  </Td>
                  <Td className="text-right tabular-nums">
                    {`${m.insight.warAttacksUsed}/${m.insight.warAttacksAvailable}`}
                  </Td>
                  <Td className="text-right tabular-nums">
                    {`${m.insight.raidAttacksUsed}/${m.insight.raidAttacksAvailable}`}
                  </Td>
                  <Td className="text-right tabular-nums">{formatNumber(m.trophies)}</Td>
                </tr>
              );
            })}
          </tbody>
        </TableWrapper>
      </Card>
    </>
  );
}
