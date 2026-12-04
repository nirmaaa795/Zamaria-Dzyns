"use client";

import React from "react";

export function AnnouncementBar() {
  return (
    <div className="bg-zd-black text-zd-ivory text-[11px] font-sans tracking-[0.25em] uppercase py-2.5 px-4 overflow-hidden border-b border-zd-charcoal relative z-40">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center space-x-8 mr-8">
            <span className="hover:text-zd-gold transition-colors font-medium">
              zamaria dzyns
            </span>
            <span className="text-zd-gold text-xs">✦</span>
            <span className="text-zd-muted hover:text-zd-ivory transition-colors">
              zamaria dzyns
            </span>
            <span className="text-zd-gold text-xs">✦</span>
            <span className="text-zd-ivory font-serif italic tracking-wider lowercase text-xs">
              zamaria dzyns atelier
            </span>
            <span className="text-zd-gold text-xs">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
