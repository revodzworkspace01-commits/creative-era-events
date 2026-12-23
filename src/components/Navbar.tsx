"use client";

import React, { useState } from "react";
import { CreativeEraLogo } from "@/components/CreativeEraLogo";

const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "what-we-solve", label: "What We Solve" },
  { id: "what-we-build", label: "What We Build" },
  { id: "capabilities", label: "Capabilities" },
  { id: "about", label: "About" },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("work");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#08090B]/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-[1600px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-8">
        {/* Left: CREATIVE ERA + subtle sector tag */}
        <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          <a
            href="#hero"
            onClick={() => setActiveId("hero")}
            aria-label="CREATIVE ERA"
            className="flex shrink-0 items-center focus:outline-none"
          >
            <CreativeEraLogo size="sm" />
          </a>

          <span className="border border-white/[0.08] bg-[#0F1115] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#8A909E] uppercase">
            CORP · PSU · GOVT
          </span>
        </div>

        {/* Center / Right Links + Brief CTA */}
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(item.id);
                }}
                className={`relative py-1 font-mono text-[11px] tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#F4F4F5]"
                    : "text-[#8A909E] hover:text-[#F4F4F5]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E58A2B] transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}

          <a
            href="#brief"
            onClick={(e) => {
              e.preventDefault();
              setActiveId("brief");
            }}
            className={`border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition ${
              activeId === "brief"
                ? "border-[#F2A93B] bg-[#F2A93B] text-[#08090B]"
                : "border-[#E58A2B] bg-[#E58A2B] text-[#08090B] hover:bg-[#F2A93B] hover:border-[#F2A93B]"
            }`}
          >
            Brief
          </a>
        </nav>
      </div>
    </header>
  );
}
