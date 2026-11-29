import type { ClanRole } from "@/lib/coc/types";
import { Badge, type Tone } from "@/components/ui/primitives";

const ROLE_LABEL: Record<ClanRole, { label: string; tone: Tone }> = {
  leader: { label: "Pemimpin", tone: "primary" },
  coLeader: { label: "Wakil", tone: "info" },
  admin: { label: "Tetua", tone: "success" },
  member: { label: "Anggota", tone: "neutral" },
};

export function RoleBadge({ role }: { role: ClanRole }) {
  const { label, tone } = ROLE_LABEL[role];
  return <Badge tone={tone}>{label}</Badge>;
}

export function MemberIdentity({
  name,
  tag,
  townHallLevel,
}: {
  name: string;
  tag: string;
  townHallLevel: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-md bg-surface-raised font-mono text-xs font-semibold text-primary"
        title={`Balai Kota ${townHallLevel}`}
      >
        <span className="sr-only">Balai Kota </span>
        {townHallLevel}
      </span>
      <div className="min-w-0">
        <p className="truncate font-medium">{name}</p>
        <p className="font-mono text-xs text-subtle">{tag}</p>
      </div>
    </div>
  );
}
