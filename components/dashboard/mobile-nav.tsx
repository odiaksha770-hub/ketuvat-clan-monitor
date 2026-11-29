"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-items";
import { ClanBrand } from "./sidebar";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b bg-surface/95 backdrop-blur lg:hidden">
      <div className="px-4 py-3">
        <ClanBrand />
      </div>
      <nav aria-label="Navigasi utama" className="overflow-x-auto">
        <ul className="flex min-w-max gap-1 px-3 pb-2">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm whitespace-nowrap transition-colors",
                    active
                      ? "bg-surface-raised font-medium text-foreground"
                      : "text-muted hover:text-foreground",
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
    </header>
  );
}
