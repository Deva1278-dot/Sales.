"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Heart, User, ChevronDown, Package, MapPin, Settings,
  HelpCircle, Phone, LogOut, ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/store";
import { useUserStore } from "@/store/user-store";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { SearchBar } from "@/components/search/SearchBar";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/collections", label: "Collections" },
  { href: "/categories", label: "Categories" },
  { href: "/offers", label: "Offers" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

const PROFILE_LINKS = [
  { href: "/account", label: "Customer Profile", icon: User },
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/addresses", label: "Saved Address", icon: MapPin },
  { href: "/account/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help Center", icon: HelpCircle },
  { href: "/contact", label: "Contact Us", icon: Phone },
];

interface NavbarProps {
  logoUrl: string;
  businessName: string;
}

export function Navbar({ logoUrl, businessName }: NavbarProps) {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const logout = useUserStore((s) => s.logout);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-gold/10">
      {/* Top bar — Amazon/Flipkart style */}
      <div className="border-b border-white/5">
        <div className="container-custom flex h-14 items-center gap-4 px-4 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={logoUrl}
              alt={businessName}
              width={160}
              height={48}
              priority
              unoptimized
              className="h-11 w-auto max-w-[130px] object-contain object-left sm:h-12 sm:max-w-[150px]"
            />
          </Link>

          <div className="hidden flex-1 md:block">
            <SearchBar className="max-w-2xl" />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link href="/wishlist" className="relative flex h-10 w-10 items-center justify-center rounded-lg text-silver hover:text-gold" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-black">{wishlistCount}</span>
              )}
            </Link>

            <button type="button" className="flex h-10 w-10 items-center justify-center rounded-lg text-silver hover:text-gold" aria-label="Cart" title="Cart (Coming Soon)">
              <ShoppingBag className="h-5 w-5" />
            </button>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-1 rounded-lg px-2 py-2 text-silver hover:text-gold"
              >
                <User className="h-5 w-5" />
                <span className="hidden text-sm sm:inline">Account</span>
                <ChevronDown className={cn("h-4 w-4 transition-transform", profileOpen && "rotate-180")} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gold/20 bg-card py-2 shadow-2xl">
                  {PROFILE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-silver hover:bg-gold/10 hover:text-gold"
                    >
                      <link.icon className="h-4 w-4" />{link.label}
                    </Link>
                  ))}
                  <hr className="my-2 border-white/10" />
                  <button type="button" onClick={() => { logout(); setProfileOpen(false); }} className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-silver hover:bg-gold/10 hover:text-gold">
                    <LogOut className="h-4 w-4" />Logout
                  </button>
                </div>
              )}
            </div>

            <Button variant="whatsapp" size="sm" className="hidden sm:flex" asChild>
              <a href={getGeneralWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div className="border-b border-white/5 px-4 py-2 md:hidden">
        <SearchBar />
      </div>

      {/* Category nav row — horizontal top nav, NO hamburger drawer */}
      <nav className="container-custom flex items-center gap-1 overflow-x-auto px-4 py-2 lg:px-8 scrollbar-hide">
        {NAV.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "shrink-0 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
              pathname === link.href ? "bg-gold/15 text-gold" : "text-silver hover:bg-white/5 hover:text-gold"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
