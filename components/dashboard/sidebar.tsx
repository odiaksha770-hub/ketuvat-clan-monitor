"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLAN_NAME, CLAN_TAG } from "@/lib/coc/config";
import { NAV_ITEMS } from "./nav-items";

export function ClanBrand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Shield className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold tracking-wide">{CLAN_NAME}</p>
        <p className="font-mono text-xs text-muted">{CLAN_TAG}</p>
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-surface lg:flex">
      <div className="border-b px-5 py-5">
        <ClanBrand />
      </div>
      <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-subtle">
          Menu
        </p>
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-surface-raised font-medium text-foreground"
                      : "text-muted hover:bg-surface-raised/60 hover:text-foreground",
                  )}
                >
                  <Icon
                    className={cn("size-4", active ? "text-primary" : "text-subtle")}
                    aria-hidden="true"
                  />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t px-5 py-4">
        <p className="text-xs text-subtle">Dasbor privat</p>
        <p className="text-xs text-muted">Clan Monitor v0.1</p>
      </div>
    </aside>
  );
}
