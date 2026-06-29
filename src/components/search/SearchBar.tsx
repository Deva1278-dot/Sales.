"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { SearchSuggestion } from "@/types";
import Link from "next/link";

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const fetchSuggestions = (q: string) => {
    if (!q.trim()) { setSuggestions([]); return; }
    setLoading(true);
    fetch(`/api/search/suggestions?q=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((data: SearchSuggestion[]) => { setSuggestions(data); setOpen(true); })
      .finally(() => setLoading(false));
  };

  const handleChange = (value: string) => {
    setQuery(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => fetchSuggestions(value), 200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div ref={wrapperRef} className={cn("relative w-full", className)}>
      <form onSubmit={handleSubmit} className="relative">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-silver-muted" />
        <Input
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => query && setOpen(true)}
          placeholder="Search sarees, fabrics, categories..."
          className="h-10 border-gold/20 bg-card pl-10 pr-10"
        />
        {loading && <Loader2 className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin text-gold" />}
      </form>

      {open && suggestions.length > 0 && (
        <div className="absolute top-full right-0 left-0 z-50 mt-1 overflow-hidden rounded-xl border border-gold/20 bg-card shadow-2xl">
          {suggestions.map((s, i) => (
            <Link
              key={`${s.type}-${s.label}-${i}`}
              href={s.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 text-sm hover:bg-gold/10"
            >
              <span className="text-white">{s.label}</span>
              <span className="text-xs text-gold capitalize">{s.type}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
