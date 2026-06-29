"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SPLASH_STORAGE_KEY, LOGO_URL } from "@/lib/constants";

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${(i * 13 + 5) % 100}%`,
  top: `${(i * 19 + 3) % 100}%`,
  size: (i % 5) + 2,
  delay: (i % 6) * 0.3,
  duration: 3 + (i % 5),
}));

type Phase = "animate" | "hold" | "flash" | "done";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<Phase>("animate");

  const finish = useCallback(() => {
    localStorage.setItem(SPLASH_STORAGE_KEY, "true");
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // 0–3s: luxury animation | 3–7s: logo hold (4s) | 7s: gold flash → home
    const t1 = setTimeout(() => setPhase("hold"), 3000);
    const t2 = setTimeout(() => setPhase("flash"), 7000);
    const t3 = setTimeout(() => {
      setPhase("done");
      finish();
    }, 7600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [finish]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="splash-root"
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
        exit={{ opacity: 0 }}
      >
        {/* Light rays */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 h-[200%] w-1 origin-top bg-gradient-to-b from-gold/30 to-transparent"
              style={{ transform: `translate(-50%, -50%) rotate(${i * 45}deg)` }}
              animate={{ opacity: phase === "animate" ? [0.2, 0.7, 0.3] : 0.15 }}
              transition={{ duration: 3, repeat: phase === "animate" ? 0 : 0 }}
            />
          ))}
        </div>

        {/* Golden particles — active during 0–3s */}
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
            animate={
              phase === "animate"
                ? { y: [0, -24, 0], opacity: [0.2, 1, 0.2] }
                : { y: 0, opacity: 0.15 }
            }
            transition={{ duration: p.duration, repeat: phase === "animate" ? Infinity : 0 }}
          />
        ))}

        {/* Show the center artwork large and crop away side borders */}
        <motion.div
          className="relative z-10 w-full px-0"
          initial={{ scale: 0.55, opacity: 0 }}
          animate={
            phase === "animate"
              ? { scale: 1, opacity: 1 }
              : phase === "hold"
                ? { scale: 1, opacity: 1 }
                : { scale: 1.02, opacity: 0 }
          }
          transition={{
            duration: phase === "animate" ? 2.8 : 0.35,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <motion.div
            className="absolute inset-0 mx-auto h-full w-[min(92vw,980px)] rounded-full bg-gold/25 blur-3xl"
            animate={
              phase === "hold"
                ? { opacity: [0.35, 0.65, 0.35], scale: [1, 1.05, 1] }
                : phase === "animate"
                  ? { opacity: 0.5, scale: 1 }
                  : { opacity: 0 }
            }
            transition={{ duration: 2.5, repeat: phase === "hold" ? Infinity : 0 }}
          />
          <div className="relative mx-auto h-[44vh] w-[94vw] max-w-[1100px] overflow-hidden sm:h-[52vh]">
            <Image
              src={LOGO_URL}
              alt="DEVA DHARSHAN Saree Wholesale"
              fill
              priority
              unoptimized
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        </motion.div>

        {/* Gold flash at 7 seconds */}
        <AnimatePresence>
          {phase === "flash" && (
            <motion.div
              key="flash"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 z-20 bg-[#D4AF37]"
            />
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}

export function SplashProvider({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(SPLASH_STORAGE_KEY)) setShowSplash(true);
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-black" />;

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      {!showSplash && children}
    </>
  );
}
