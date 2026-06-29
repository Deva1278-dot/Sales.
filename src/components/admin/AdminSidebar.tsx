import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  Tag,
  ShoppingCart,
  Users,
  Star,
  FolderOpen,
  Layers,
  Settings,
  BarChart3,
} from "lucide-react";
import { SITE_NAME, LOGO_URL } from "@/lib/constants";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/collections", label: "Collections", icon: Layers },
  { href: "/admin/categories", label: "Categories", icon: FolderOpen },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/offers", label: "Offers", icon: Tag },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/5 bg-card lg:block">
      <div className="border-b border-white/5 p-6">
        <Link href="/admin" className="flex items-center gap-3">
          <Image src={LOGO_URL} alt={SITE_NAME} width={120} height={40} unoptimized className="h-9 w-auto object-contain" />
          <div>
            <p className="text-sm font-bold text-gold">Admin</p>
            <p className="text-xs text-silver-muted">{SITE_NAME}</p>
          </div>
        </Link>
      </div>
      <nav className="p-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-silver-muted transition-colors hover:bg-gold/10 hover:text-gold">
            <link.icon className="h-4 w-4" />{link.label}
          </Link>
        ))}
        <Link href="/" className="mt-4 flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-silver-muted hover:text-gold">← Back to Store</Link>
      </nav>
    </aside>
  );
}

export function AdminMobileNav() {
  return (
    <div className="flex items-center justify-between border-b border-white/5 bg-card p-4 lg:hidden">
      <span className="font-semibold text-gold">Admin Panel</span>
      <div className="flex gap-1">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10" aria-label={link.label}>
            <link.icon className="h-4 w-4" />
          </Link>
        ))}
      </div>
    </div>
  );
}
