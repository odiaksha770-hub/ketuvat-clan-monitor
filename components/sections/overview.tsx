import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Clan, ClanWar } from "@/lib/coc/types";
import type { ScoredMember } from "@/lib/scored-members";
import { getActivityStatus } from "@/lib/activity-score";
import { Badge, Card, CardHeader, ProgressBar } from "@/components/ui/primitives";
import { MemberIdentity } from "@/components/dashboard/member-cells";
import { formatNumber, formatPercent } from "@/lib/utils";

const CLAN_TYPE_LABEL: Record<Clan["type"], string> = {
  open: "Terbuka",
  inviteOnly: "Hanya Undangan",
  closed: "Tertutup",
};

const WAR_STATE: Record<ClanWar["state"], { label: string; tone: "danger" | "info" | "neutral" | "success" }> = {
  inWar: { label: "Hari Perang", tone: "danger" },
  preparation: { label: "Persiapan", tone: "info" },
  warEnded: { label: "Selesai", tone: "success" },
  notInWar: { label: "Tidak Berperang", tone: "neutral" },
};

function SectionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
    >
      {label}
      <ArrowRight className="size-3" aria-hidden="true" />
    </Link>
  );
}

export function ClanProfileCard({ clan }: { clan: Clan }) {
  const rows = [
    { label: "Tipe", value: CLAN_TYPE_LABEL[clan.type] },
    { label: "Lokasi", value: clan.location.name },
    { label: "Syarat Trofi", value: formatNumber(clan.requiredTrophies) },
    { label: "Syarat Balai Kota", value: `TH ${clan.requiredTownhallLevel}` },
    { label: "Liga Perang", value: clan.warLeague.name },
    { label: "Liga Ibu Kota", value: clan.capitalLeague.name },
    { label: "Frekuensi Perang", value: clan.warFrequency === "always" ? "Selalu" : clan.warFrequency },
    { label: "Log Perang", value: clan.isWarLogPublic ? "Publik" : "Privat" },
  ];

  return (
    <Card>
      <CardHeader title="Profil Klan" description={clan.description} />
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 px-5 py-5 sm:grid-cols-4">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-xs text-subtle">{row.label}</dt>
            <dd className="mt-0.5 text-sm font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

export function CurrentWarCard({ war }: { war: ClanWar }) {
  const maxAttacks = war.teamSize * war.attacksPerMember;
  const maxStars = war.teamSize * 3;
  const sides = [
    { side: war.clan, highlight: true },
    { side: war.opponent, highlight: false },
  ];

  return (
    <Card>
      <CardHeader
        title="Perang Saat Ini"
        description={`${war.teamSize} vs ${war.teamSize} · ${war.attacksPerMember} serangan per anggota`}
        action={<Badge tone={WAR_STATE[war.state].tone}>{WAR_STATE[war.state].label}</Badge>}
      />
      <div className="flex flex-col gap-5 px-5 py-5">
        {sides.map(({ side, highlight }) => (
          <div key={side.tag}>
            <div className="flex items-baseline justify-between gap-3">
              <p className={highlight ? "font-semibold" : "font-medium text-muted"}>{side.name}</p>
              <p className="text-lg font-semibold tabular-nums">
                {side.stars}
                <span className="text-xs font-normal text-subtle">{` / ${maxStars} bintang`}</span>
              </p>
            </div>
            <div className="mt-2">
              <ProgressBar
                value={side.destructionPercentage}
                tone={highlight ? "primary" : "neutral"}
                label={`Persentase kehancuran ${side.name}`}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-xs text-muted">
              <span>{`Kehancuran ${formatPercent(side.destructionPercentage, 1)}`}</span>
              <span>{`${side.attacks}/${maxAttacks} serangan`}</span>
            </div>
          </div>
        ))}
        <SectionLink href="/perang" label="Lihat detail perang" />
      </div>
    </Card>
  );
}

export function TopDonorsCard({ members }: { members: ScoredMember[] }) {
  const top = [...members].sort((a, b) => b.donations - a.donations).slice(0, 5);
  const max = top[0]?.donations ?? 0;

  return (
    <Card>
      <CardHeader
        title="Donatur Teratas"
        description="Musim ini"
        action={<SectionLink href="/donasi" label="Semua" />}
      />
      <ol className="flex flex-col gap-4 px-5 py-5">
        {top.map((member, i) => (
          <li key={member.tag} className="flex items-center gap-3">
            <span className="w-4 text-xs font-semibold text-subtle tabular-nums">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-medium">{member.name}</p>
                <p className="text-sm tabular-nums">{formatNumber(member.donations)}</p>
              </div>
              <div className="mt-1.5">
                <ProgressBar value={member.donations} max={max} label={`Donasi ${member.name}`} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function ActivitySummaryCard({ members }: { members: ScoredMember[] }) {
  const groups = { success: 0, primary: 0, danger: 0 };
  for (const m of members) groups[getActivityStatus(m.insight.lastActiveHoursAgo).tone] += 1;
  const total = members.length;
  const avgScore = Math.round(members.reduce((s, m) => s + m.score.total, 0) / Math.max(total, 1));
  const lowest = [...members].sort((a, b) => a.score.total - b.score.total).slice(0, 3);

  const segments = [
    { key: "success", label: "Aktif (≤ 24 jam)", count: groups.success, className: "bg-success" },
    { key: "primary", label: "Jarang (≤ 3 hari)", count: groups.primary, className: "bg-primary" },
    { key: "danger", label: "Tidak aktif (> 3 hari)", count: groups.danger, className: "bg-danger" },
  ];

  return (
    <Card>
      <CardHeader
        title="Ringkasan Aktivitas"
        description={`Rata-rata skor aktivitas: ${avgScore}/100`}
        action={<SectionLink href="/aktivitas" label="Detail" />}
      />
      <div className="flex flex-col gap-5 px-5 py-5">
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-surface-raised" aria-hidden="true">
          {segments.map((s) => (
            <div key={s.key} className={s.className} style={{ width: `${(s.count / total) * 100}%` }} />
          ))}
        </div>
        <ul className="flex flex-col gap-2">
          {segments.map((s) => (
            <li key={s.key} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-muted">
                <span className={`size-2 rounded-full ${s.className}`} aria-hidden="true" />
                {s.label}
              </span>
              <span className="font-medium tabular-nums">{`${s.count} anggota`}</span>
            </li>
          ))}
        </ul>
        <div className="border-t pt-4">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-subtle">
            Perlu perhatian
          </p>
          <ul className="flex flex-col gap-3">
            {lowest.map((m) => (
              <li key={m.tag} className="flex items-center justify-between gap-3">
                <MemberIdentity name={m.name} tag={m.tag} townHallLevel={m.townHallLevel} />
                <Badge tone={m.score.tier.tone}>{`${m.score.total} · ${m.score.tier.label}`}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
