"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const OUTRO_THRESHOLD_RATIO = 0.68;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [progress, setProgress] = useState(0); // 0..1 across video loop
  const [reducedMotion, setReducedMotion] = useState(false);

  // Subtle scroll-linked parallax & fade framing
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };
    const timer = setTimeout(sync, 0);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(timer);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;
    setProgress(Math.min(1, Math.max(0, vid.currentTime / vid.duration)));
  };

  // Gentle scale/zoom pacing synced to the 2013-2026 kinetic build-up -> outro
  // origin-[15%_15%] + scale >= 1.16 pushes the bottom-right corner past the viewport
  const isOutroPhase = progress >= OUTRO_THRESHOLD_RATIO;
  const videoScale = reducedMotion
    ? 1
    : isOutroPhase
    ? 1.16
    : 1.16 + progress * 0.04;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden bg-[#08090B]"
    >
      {/* Parallax Video / Static Reduced-Motion Layer */}
      <motion.div
        style={reducedMotion ? undefined : { y: parallaxY, opacity: scrollOpacity }}
        className="absolute inset-0 overflow-hidden bg-[#08090B]"
      >
        <div
          className="h-full w-full origin-[15%_15%] transition-transform duration-700 ease-out"
          style={{ transform: `scale(${videoScale})` }}
        >
          {reducedMotion ? (
            <Image
              src={`${BASE_PATH}/images/hero-stage-poster.svg`}
              alt="Creative Era architectural stage infrastructure"
              fill
              unoptimized
              priority
              className="object-cover opacity-85"
            />
          ) : (
            <video
              ref={videoRef}
              src={`${BASE_PATH}/video/creative-era-2013-2026.mp4`}
              poster={`${BASE_PATH}/images/hero-stage-poster.svg`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        {/* Clean edge framing vignette + subtle bottom contrast & corner hygiene gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 260px 180px at 100% 100%, rgba(8,9,11,0.96) 0%, rgba(8,9,11,0.7) 55%, transparent 100%), radial-gradient(circle at 50% 45%, transparent 45%, rgba(8,9,11,0.58) 100%), linear-gradient(180deg, rgba(8,9,11,0.35) 0%, rgba(8,9,11,0.08) 42%, rgba(8,9,11,0.82) 100%)",
          }}
        />
      </motion.div>

      {/* Minimal HUD Overlay — smoothly fades out before the CreativeEra logo outro */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-4 pb-10 sm:px-8 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: isOutroPhase ? 0 : 1,
            y: isOutroPhase ? 10 : 0,
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl pointer-events-none"
        >
          <h1 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F4F5] sm:text-5xl">
            You bring the objective.{" "}
            <span className="text-[#F4F4F5]/75">
              We build what gets it there.
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#8A909E] sm:text-base">
            End-to-end Corporate, PSU &amp; Government event infrastructure —
            2013 to 2026.
          </p>
        </motion.div>
      </div>

      {/* Hairline Video Progress Indicator */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-white/[0.08]">
        <div
          className="h-full bg-[#E58A2B] transition-[width] duration-150 ease-linear"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>
    </section>
  );
}
