"use client";

import { useRef, useState, useEffect, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HorizontalSliderProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  autoScroll?: boolean;
  autoScrollSpeed?: number;
  className?: string;
  banner?: ReactNode;
}

export function HorizontalSlider({
  children,
  title,
  subtitle,
  viewAllHref,
  autoScroll = false,
  autoScrollSpeed = 1,
  className,
  banner,
}: HorizontalSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [paused, setPaused] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 0);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
    setTimeout(checkScroll, 300);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    el?.addEventListener("scroll", checkScroll);
    return () => el?.removeEventListener("scroll", checkScroll);
  }, []);

  useEffect(() => {
    if (!autoScroll || paused) return;
    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: autoScrollSpeed, behavior: "auto" });
      }
    }, 30);
    return () => clearInterval(interval);
  }, [autoScroll, paused, autoScrollSpeed]);

  return (
    <section className={cn("section-padding", className)}>
      <div className="container-custom">
        {banner}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-silver-muted">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">
            {viewAllHref && (
              <a href={viewAllHref} className="mr-2 text-sm text-gold hover:underline">View All</a>
            )}
            <button type="button" onClick={() => scroll("left")} disabled={!canLeft} className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold disabled:opacity-30" aria-label="Scroll left">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll("right")} disabled={!canRight} className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold disabled:opacity-30" aria-label="Scroll right">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

export function HorizontalCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-[260px] shrink-0 sm:w-[280px]", className)}>
      {children}
    </div>
  );
}
