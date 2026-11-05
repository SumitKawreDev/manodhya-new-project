// src/pages/ExplorePlots.jsx
import React, { useEffect, useState, useRef } from 'react';
import ExploreHero from '../components/explore/ExploreHero';
import PlotFilters from '../components/explore/PlotFilters';
import PlotScene3D from '../components/explore/PlotScene3D';
import PlotSceneFallback2D from '../components/explore/PlotSceneFallback2D';
import PlotDetailsPanel from '../components/explore/PlotDetailsPanel';
import PlotLegend from '../components/explore/PlotLegend';
import PlotEnquiryForm from '../components/explore/PlotEnquiryForm';
import { fetchPlots } from '../services/plotService';

export default function ExplorePlots() {
  const explorerRef = useRef(null);

  const [plots, setPlots] = useState([]);
  const [isVerifiedInventory, setIsVerifiedInventory] = useState(false);
  const [loading, setLoading] = useState(true);

  const [selectedPlot, setSelectedPlot] = useState(null);
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('3D');
  const [enquiryPlot, setEnquiryPlot] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetchPlots().then(({ plots: loadedPlots, isVerifiedInventory: verified }) => {
      if (!isMounted) return;
      setPlots(loadedPlots);
      setIsVerifiedInventory(verified);
      // Pre-select Plot A-12 by default to match the reference screenshot
      const defaultPlot =
        loadedPlots.find((p) => p.plotNumber === 'A-12') || loadedPlots[0];
      setSelectedPlot(defaultPlot);
      setLoading(false);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Search by Plot Number handler
  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;
    const normalized = searchQuery.trim().toUpperCase();
    const matched = plots.find(
      (p) => p.plotNumber.toUpperCase() === normalized
    );
    if (matched) {
      setSelectedPlot(matched);
      setSelectedAvailability('All');
    }
  };

  // Reset filters and camera selection
  const handleResetView = () => {
    setSelectedAvailability('All');
    setSearchQuery('');
    const defaultPlot =
      plots.find((p) => p.plotNumber === 'A-12') || plots[0] || null;
    setSelectedPlot(defaultPlot);
  };

  // Scroll smoothly to the 3D Explorer when clicking the Hero CTA
  const scrollToExplorer = () => {
    explorerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Compute dynamic counts (displayed only when `isVerifiedInventory` is true)
  const counts = {
    All: plots.length,
    Available: plots.filter((p) => p.availability === 'Available').length,
    Booked: plots.filter((p) => p.availability === 'Booked').length,
    Sold: plots.filter((p) => p.availability === 'Sold').length,
  };

  return (
    <div className="min-h-screen bg-[#F8F4EA] text-[#37443D]">
      {/* 1. Hero / Intro Banner */}
      <ExploreHero onExploreClick={scrollToExplorer} />

      {/* 2. Three-Column Interactive Explorer Area */}
      <section
        ref={explorerRef}
        className="mx-auto w-full max-w-[1430px] px-4 py-5 sm:px-6 sm:py-6 md:px-8 lg:px-6 lg:py-8 xl:px-0 2xl:px-0"
      >
        {loading ? (
          <div className="flex h-[560px] items-center justify-center rounded-[22px] border border-[#C9A24A]/35 bg-[#FDFBF6] text-base font-semibold text-[#0B211C]">
            Loading Interactive Colony Layout...
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* LEFT SIDEBAR: Filters & View Controls (2.5 / 12 cols on desktop) */}
            <div className="lg:col-span-3 xl:col-span-2">
              <PlotFilters
                selectedAvailability={selectedAvailability}
                onSelectAvailability={setSelectedAvailability}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSearchSubmit={handleSearchSubmit}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onResetView={handleResetView}
                counts={counts}
                isVerifiedInventory={isVerifiedInventory}
              />
            </div>

            {/* CENTER: Real-Time 3D Colony Scene or 2D Schematic Plan (7 / 12 cols) */}
            <div className="lg:col-span-6 xl:col-span-7">
              {viewMode === '3D' ? (
                <PlotScene3D
                  plots={plots}
                  selectedPlot={selectedPlot}
                  onSelectPlot={setSelectedPlot}
                  selectedAvailability={selectedAvailability}
                  onResetView={handleResetView}
                />
              ) : (
                <PlotSceneFallback2D
                  plots={plots}
                  selectedPlot={selectedPlot}
                  onSelectPlot={setSelectedPlot}
                  selectedAvailability={selectedAvailability}
                />
              )}
              <PlotLegend />
            </div>

            {/* RIGHT SIDEBAR: Dynamic Plot Details Panel (3 / 12 cols) */}
            <div className="lg:col-span-3 xl:col-span-3">
              <PlotDetailsPanel
                selectedPlot={selectedPlot}
                onClearSelection={() => setSelectedPlot(null)}
                onOpenEnquiry={(plot) => setEnquiryPlot(plot)}
              />
            </div>
          </div>
        )}
      </section>

      {/* 3. Plot-Specific Enquiry Modal */}
      {enquiryPlot && (
        <PlotEnquiryForm
          plot={enquiryPlot}
          onClose={() => setEnquiryPlot(null)}
        />
      )}
    </div>
  );
}