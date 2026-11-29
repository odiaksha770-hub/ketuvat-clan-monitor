import {
  Activity,
  Castle,
  Gauge,
  HandHeart,
  LayoutDashboard,
  Swords,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/aktivitas", label: "Aktivitas Anggota", icon: Activity },
  { href: "/donasi", label: "Donasi", icon: HandHeart },
  { href: "/perang", label: "Perang Klan", icon: Swords },
  { href: "/cwl", label: "CWL", icon: Trophy },
  { href: "/ibu-kota", label: "Ibu Kota Klan", icon: Castle },
  { href: "/skor-aktivitas", label: "Skor Aktivitas", icon: Gauge },
];
