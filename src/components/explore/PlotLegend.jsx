// src/components/explore/PlotLegend.jsx
import React from 'react';

export default function PlotLegend() {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C9A24A]/30 bg-[#FDFBF6] px-4 py-2.5 text-xs text-[#37443D] shadow-sm">
      <div className="flex flex-wrap items-center gap-4">
        <span className="font-bold text-[#0B211C]">Plot Status Legend:</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#2E8B22]" />
          <span>Available (Open for Enquiry)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#E5A93B]" />
          <span>Booked (Hold / Under Discussion)</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#C93B3B]" />
          <span>Sold (Allocated)</span>
        </span>
      </div>
      <span className="text-[11px] italic text-[#37443D]/80">
        Drag to rotate • Scroll to zoom • Click any plot to inspect
      </span>
    </div>
  );
}