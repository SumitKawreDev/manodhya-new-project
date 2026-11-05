// src/components/explore/PlotSceneFallback2D.jsx
import React from 'react';

const STATUS_BADGE_COLORS = {
  Available: 'bg-[#2E8B22] border-[#43A047] text-white',
  Booked: 'bg-[#E5A93B] border-[#F0C965] text-[#0B211C]',
  Sold: 'bg-[#C93B3B] border-[#E57373] text-white',
};

export default function PlotSceneFallback2D({
  plots,
  selectedPlot,
  onSelectPlot,
  selectedAvailability,
}) {
  const sections = ['Section A', 'Section B', 'Section C', 'Section D', 'Section E', 'Section F'];

  return (
    <div className="flex h-[500px] w-full flex-col justify-between overflow-y-auto rounded-[22px] border-2 border-[#C9A24A]/55 bg-[#122B22] p-5 text-[#F8F4EA] shadow-inner sm:h-[580px] lg:h-[640px]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#C9A24A]/30 pb-3">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#E6C56A]">
            2D Master Plan Interactive Grid (Prototype Layout)
          </h3>
          <p className="text-xs text-[#F8F4EA]/80">
            Select any plot number below to inspect its layout reference and submit an enquiry.
          </p>
        </div>
        <span className="rounded-full border border-[#C9A24A]/50 bg-[#0B211C] px-3 py-1 text-xs text-[#E6C56A]">
          2D Schematic Mode
        </span>
      </div>

      {/* Section Grids */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {sections.map((secName) => {
          const sectionPlots = plots.filter((p) => p.section === secName);
          return (
            <div
              key={secName}
              className="rounded-2xl border border-[#C9A24A]/30 bg-[#0B211C]/75 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-serif text-sm font-bold text-[#E6C56A]">
                  {secName}
                </span>
                <span className="text-[11px] text-[#F8F4EA]/70">
                  Internal 40ft / 30ft Road Access
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {sectionPlots.map((plot) => {
                  const isSelected = selectedPlot?.id === plot.id;
                  const isFilteredOut =
                    selectedAvailability !== 'All' &&
                    plot.availability !== selectedAvailability;

                  return (
                    <button
                      key={plot.id}
                      type="button"
                      onClick={() => onSelectPlot(plot)}
                      className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs font-bold transition-all ${
                        STATUS_BADGE_COLORS[plot.availability]
                      } ${
                        isSelected
                          ? 'ring-4 ring-[#4BFF36] scale-105 shadow-lg'
                          : 'hover:brightness-110'
                      } ${isFilteredOut ? 'opacity-25' : 'opacity-100'}`}
                    >
                      <span>{plot.plotNumber}</span>
                      <span className="mt-0.5 text-[9px] font-normal opacity-90">
                        {plot.availability}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}