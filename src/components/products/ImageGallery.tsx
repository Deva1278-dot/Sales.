"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn, X, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
  productName: string;
  video?: string | null;
}

export function ImageGallery({ images, productName, video }: ImageGalleryProps) {
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const display = images.slice(0, 10);

  const navigate = (dir: "prev" | "next") => {
    setSelected((s) => {
      if (dir === "prev") return s > 0 ? s - 1 : display.length - 1;
      return s < display.length - 1 ? s + 1 : 0;
    });
  };

  return (
    <>
      <div className="space-y-4">
        <div className="group relative overflow-hidden rounded-2xl gold-border bg-card">
          <div className="relative aspect-[3/4] w-full">
            <Image
              src={display[selected]}
              alt={`${productName} - ${selected + 1}`}
              fill
              priority
              quality={95}
              sizes="(max-width:1024px) 100vw, 50vw"
              className="object-contain object-center"
            />
          </div>
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <button type="button" onClick={() => setZoom(true)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/70 text-white backdrop-blur-sm" aria-label="Zoom">
              <ZoomIn className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setFullscreen(true)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/70 text-white backdrop-blur-sm" aria-label="Fullscreen">
              <Maximize2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {display.map((img, i) => (
            <button key={i} type="button" onClick={() => setSelected(i)} className={cn("relative aspect-square overflow-hidden rounded-lg border-2 bg-card transition-all", selected === i ? "border-gold ring-2 ring-gold/20" : "border-transparent opacity-60 hover:opacity-100")}>
              <Image src={img} alt="" fill sizes="80px" quality={80} className="object-contain object-center p-0.5" />
            </button>
          ))}
        </div>

        {video && (
          <div className="overflow-hidden rounded-2xl gold-border">
            <video src={video} controls className="w-full" poster={display[0]}><track kind="captions" /></video>
          </div>
        )}
      </div>

      <AnimatePresence>
        {(zoom || fullscreen) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4" onClick={() => { setZoom(false); setFullscreen(false); }}>
            <button type="button" onClick={() => { setZoom(false); setFullscreen(false); }} className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white"><X className="h-6 w-6" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); navigate("prev"); }} className="absolute left-4 z-10 rounded-full bg-white/10 p-3 text-white"><ChevronLeft className="h-6 w-6" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); navigate("next"); }} className="absolute right-4 z-10 rounded-full bg-white/10 p-3 text-white"><ChevronRight className="h-6 w-6" /></button>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative max-h-[95vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image src={display[selected]} alt={productName} width={1400} height={1800} quality={100} className="max-h-[95vh] w-auto object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
