// src/components/explore/PlotDetailsPanel.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  X,
  Maximize,
  Ruler,
  Compass,
  MapPin,
  Info,
  MessageSquare,
  Calendar,
} from 'lucide-react';

const STATUS_PILL_STYLE = {
  Available: {
    bg: 'bg-[#E6F4EA] text-[#1B5E20] border-[#A8DAB5]',
    dot: 'bg-[#2E8B22]',
  },
  Booked: {
    bg: 'bg-[#FEF3D6] text-[#7A4F01] border-[#F5D68E]',
    dot: 'bg-[#E5A93B]',
  },
  Sold: {
    bg: 'bg-[#FDE8E8] text-[#8B1E1E] border-[#F5B5B5]',
    dot: 'bg-[#C93B3B]',
  },
};

export default function PlotDetailsPanel({
  selectedPlot,
  onClearSelection,
  onOpenEnquiry,
}) {
  if (!selectedPlot) {
    return (
      <aside className="flex flex-col justify-center rounded-[22px] border border-[#C9A24A]/35 bg-[#FDFBF6] p-6 text-center shadow-[0_12px_32px_-8px_rgba(11,33,28,0.08)]">
        <Layers className="mx-auto mb-3 h-10 w-10 text-[#C9A24A]" />
        <h2 className="font-serif text-xl font-bold text-[#0B211C]">
          Select a Plot
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#37443D]">
          Click any plot inside the interactive 3D colony view to inspect its
          layout reference, dimensions, facing, and availability status.
        </p>
      </aside>
    );
  }

  const statusStyle =
    STATUS_PILL_STYLE[selectedPlot.availability] || STATUS_PILL_STYLE.Available;

  return (
    <aside className="flex flex-col justify-between rounded-[22px] border border-[#C9A24A]/35 bg-[#FDFBF6] p-5 shadow-[0_12px_32px_-8px_rgba(11,33,28,0.08)]">
      <div>
        {/* Panel Header */}
        <div className="mb-4 flex items-center justify-between border-b border-[#C9A24A]/20 pb-3">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[#8A6621]" />
            <h2 className="font-serif text-xl font-bold text-[#0B211C]">
              Plot Details
            </h2>
          </div>
          <button
            type="button"
            onClick={onClearSelection}
            aria-label="Clear plot selection"
            className="rounded-lg p-1 text-[#37443D] hover:bg-[#F2E9D5] hover:text-[#0B211C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Highlighted Plot Number Banner */}
        <div className="mb-4 flex items-center justify-between rounded-xl bg-[#DCE8DF] px-4 py-2.5">
          <span className="text-sm font-bold text-[#0B211C]">Plot Number</span>
          <span className="rounded-lg bg-[#0B211C] px-3 py-1 text-sm font-bold text-white">
            {selectedPlot.plotNumber}
          </span>
        </div>

        {/* Plot Specifications List (No Public Prices Displayed) */}
        <div className="divide-y divide-[#C9A24A]/15 text-xs sm:text-[13px]">
          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-[#37443D]">
              <Maximize className="h-4 w-4 text-[#8A6621]" />
              <span>Plot Area</span>
            </span>
            <span className="font-bold text-[#0B211C]">
              {selectedPlot.areaSqFt}
            </span>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-[#37443D]">
              <Ruler className="h-4 w-4 text-[#8A6621]" />
              <span>Dimensions (L × W)</span>
            </span>
            <span className="font-bold text-[#0B211C]">
              {selectedPlot.length} × {selectedPlot.width}
            </span>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-[#37443D]">
              <Compass className="h-4 w-4 text-[#8A6621]" />
              <span>Facing</span>
            </span>
            <span className="font-bold text-[#0B211C]">
              {selectedPlot.facing}
            </span>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-[#37443D]">
              <MapPin className="h-4 w-4 text-[#8A6621]" />
              <span>Layout Reference</span>
            </span>
            <span className="font-bold text-[#0B211C]">
              {selectedPlot.section}
            </span>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-[#37443D]">
              <Layers className="h-4 w-4 text-[#8A6621]" />
              <span>Availability</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${statusStyle.bg}`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${statusStyle.dot}`} />
              <span>{selectedPlot.availability}</span>
            </span>
          </div>
        </div>

        {/* Availability Confirmation Note */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#C9A24A]/35 bg-[#F9F2E2] p-3 text-[11.5px] leading-relaxed text-[#37443D]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6621]" />
          <span>
            Availability can change. Please confirm the current status with the
            project team.
          </span>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="mt-5 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => onOpenEnquiry(selectedPlot)}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0F4C35] py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0B211C]"
        >
          <MessageSquare className="h-4 w-4 text-[#E6C56A]" />
          <span>Enquire About This Plot</span>
        </button>

        <Link
          to="/contact#book-site-visit"
          className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6] py-3 text-sm font-semibold text-[#0B211C] transition-colors hover:bg-[#F3E9D2]"
        >
          <Calendar className="h-4 w-4 text-[#8A6621]" />
          <span>Book a Site Visit</span>
        </Link>
      </div>
    </aside>
  );
}