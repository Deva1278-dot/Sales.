"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

const DISMISSED_KEY = "devadharshan_popup_dismissed";

export function PopupBanner() {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ active: false, image: "", link: "/offers" });

  useEffect(() => {
    if (sessionStorage.getItem(DISMISSED_KEY)) return;
    fetch("/api/settings")
      .then((r) => r.json())
      .then((s) => {
        if (s.popup_banner_active && s.popup_banner_image) {
          setData({ active: true, image: s.popup_banner_image, link: s.popup_banner_link || "/offers" });
          setVisible(true);
        }
      });
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(DISMISSED_KEY, "1");
    setVisible(false);
  };

  if (!visible || !data.active) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" onClick={dismiss}>
      <div className="relative max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={dismiss} className="absolute -top-3 -right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-black shadow-lg">
          <X className="h-4 w-4" />
        </button>
        <Link href={data.link} onClick={dismiss}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl gold-border">
            <Image src={data.image} alt="Special Offer" fill className="object-cover" sizes="(max-width:512px) 100vw, 512px" />
          </div>
        </Link>
      </div>
    </div>
  );
}
