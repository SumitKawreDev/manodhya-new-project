// src/components/explore/PlotFilters.jsx
import React from 'react';
import {
  Filter,
  Search,
  Layers,
  Box,
  Map,
  RotateCcw,
} from 'lucide-react';

const AVAILABILITY_OPTIONS = [
  { id: 'All', label: 'All Plots', dotClass: 'border-2 border-[#0B211C] bg-[#0B211C]' },
  { id: 'Available', label: 'Available', dotClass: 'bg-[#2E8B22]' },
  { id: 'Booked', label: 'Booked', dotClass: 'bg-[#E5A93B]' },
  { id: 'Sold', label: 'Sold', dotClass: 'bg-[#C93B3B]' },
];

export default function PlotFilters({
  selectedAvailability,
  onSelectAvailability,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  viewMode,
  onViewModeChange,
  onResetView,
  counts,
  isVerifiedInventory,
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <aside className="flex flex-col justify-between rounded-[22px] border border-[#C9A24A]/35 bg-[#FDFBF6] p-5 shadow-[0_12px_32px_-8px_rgba(11,33,28,0.08)]">
      <div>
        {/* Filter Header */}
        <div className="mb-4 flex items-center gap-2.5 border-b border-[#C9A24A]/20 pb-3">
          <Filter className="h-5 w-5 text-[#8A6621]" />
          <h2 className="font-serif text-xl font-bold text-[#0B211C]">
            Filter Plots
          </h2>
        </div>

        {/* Availability Filter List */}
        <div className="mb-6">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0B211C]">
            Availability
          </p>
          <div className="space-y-1.5">
            {AVAILABILITY_OPTIONS.map((option) => {
              const isSelected = selectedAvailability === option.id;
              const countValue = counts?.[option.id];

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectAvailability(option.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#E3EBE6] font-semibold text-[#0B211C]'
                      : 'text-[#37443D] hover:bg-[#F4EFE4]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-3.5 w-3.5 rounded-full ${option.dotClass}`}
                    />
                    <span>{option.label}</span>
                  </span>

                  {/* Only show counts if backed by verified inventory data */}
                  {isVerifiedInventory && typeof countValue === 'number' && (
                    <span className="text-xs text-[#37443D]/80">
                      ({countValue})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search by Plot Number */}
        <div className="mb-6 border-t border-[#C9A24A]/20 pt-5">
          <label
            htmlFor="plot-search-input"
            className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0B211C]"
          >
            <Search className="h-4 w-4 text-[#8A6621]" />
            <span>Search by Plot Number</span>
          </label>
          <form onSubmit={handleFormSubmit} className="flex gap-2">
            <input
              id="plot-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="e.g. A-12, B-02..."
              className="min-w-0 flex-1 rounded-xl border border-[#C9A24A]/40 bg-white px-3 py-2 text-xs text-[#0B211C] placeholder-[#37443D]/50 focus:border-[#0B211C] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#0B211C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#18352C]"
            >
              Search
            </button>
          </form>
        </div>

        {/* View Mode Switcher (3D View / 2D Plan) */}
        <div className="mb-5 border-t border-[#C9A24A]/20 pt-5">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#0B211C]">
            <Layers className="h-4 w-4 text-[#8A6621]" />
            <span>View Mode</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#C9A24A]/35 bg-[#F8F4EA] p-1">
            <button
              type="button"
              onClick={() => onViewModeChange('3D')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
                viewMode === '3D'
                  ? 'bg-[#0B211C] text-white shadow-sm'
                  : 'text-[#0B211C] hover:bg-[#C9A24A]/15'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D View</span>
            </button>

            <button
              type="button"
              onClick={() => onViewModeChange('2D')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all ${
                viewMode === '2D'
                  ? 'bg-[#0B211C] text-white shadow-sm'
                  : 'text-[#0B211C] hover:bg-[#C9A24A]/15'
              }`}
            >
              <span>2D Plan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reset View Button */}
      <button
        type="button"
        onClick={onResetView}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#C9A24A]/45 bg-[#F8F4EA] py-2.5 text-xs font-semibold text-[#0B211C] transition-colors hover:bg-[#EFE6D2]"
      >
        <RotateCcw className="h-3.5 w-3.5 text-[#8A6621]" />
        <span>Reset View</span>
      </button>
    </aside>
  );
}