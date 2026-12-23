"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";

export default function HomePage() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F4F5]">
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
