import { Database } from "lucide-react";
import { getDataSourceStatus } from "@/lib/coc/repository";
import { formatDate } from "@/lib/utils";

export async function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const status = await getDataSourceStatus();
  const isPlaceholder = status.mode === "placeholder";

  return (
    <div className="mb-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-balance text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-pretty text-sm text-muted">{description}</p>
        </div>
        <div className="flex items-center gap-2 rounded-md border bg-surface px-3 py-1.5 text-xs text-muted">
          <Database className="size-3.5 text-subtle" aria-hidden="true" />
          <span>
            Sumber:{" "}
            <span className="font-medium text-foreground">
              {isPlaceholder ? "Data contoh (statis)" : "API Resmi Clash of Clans"}
            </span>
          </span>
          <span aria-hidden="true" className="text-subtle">
            {"·"}
          </span>
          <span>
            Sinkron terakhir:{" "}
            {status.lastSyncedAt ? formatDate(status.lastSyncedAt) : "Belum pernah"}
          </span>
        </div>
      </div>
      {isPlaceholder ? (
        <p className="rounded-md border border-primary/25 bg-primary/5 px-4 py-2.5 text-xs leading-relaxed text-muted">
          <span className="font-medium text-primary">Mode pratinjau.</span> Angka di halaman ini
          adalah data contoh untuk keperluan tata letak dan belum terhubung ke API resmi Clash of
          Clans.
        </p>
      ) : null}
    </div>
  );
}
