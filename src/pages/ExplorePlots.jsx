import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Map,
  Box,
  Layers,
  MessageSquare,
  CheckCircle2,
  Info,
} from 'lucide-react';

// Existing project UI components
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';

// Explore Plots modular components & services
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

  // Plot data state
  const [plots, setPlots] = useState([]);
  const [isVerifiedInventory, setIsVerifiedInventory] = useState(false);
  const [loading, setLoading] = useState(true);

  // Interactive selection & filter state
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedSectionFilter, setSelectedSectionFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('3D');
  const [enquiryPlot, setEnquiryPlot] = useState(null);

  // Load plot records on mount
  useEffect(() => {
    let isMounted = true;
    fetchPlots().then(({ plots: loadedPlots, isVerifiedInventory: verified }) => {
      if (!isMounted) return;
      setPlots(loadedPlots);
      setIsVerifiedInventory(verified);

      // Default to Plot A-12 to match the reference screenshot
      const defaultPlot =
        loadedPlots.find((p) => p.plotNumber === 'A-12') || loadedPlots[0];
      setSelectedPlot(defaultPlot);
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Automatically switch viewMode and scroll if navigated via #master-plan, #3d-plot-view, or #plot-details
  // useEffect(() => {
  //   const handleHashScroll = () => {
  //     const hash = window.location.hash;
  //     if (!hash) return;

  //     if (hash === '#master-plan') {
  //       setViewMode('2D');
  //     } else if (hash === '#3d-plot-view') {
  //       setViewMode('3D');
  //     }

  //     const targetEl = document.querySelector(hash);
  //     if (targetEl) {
  //       setTimeout(() => {
  //         targetEl.scrollIntoView({ behavior: 'smooth' });
  //       }, 100);
  //     }
  //   };

  //   handleHashScroll();
  //   window.addEventListener('hashchange', handleHashScroll);
  //   return () => window.removeEventListener('hashchange', handleHashScroll);
  // }, []);

  // Automatically switch viewMode and scroll if navigated via #master-plan, #3d-plot-view, or #plot-details
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (!hash) return;

      if (hash === '#master-plan') {
        setViewMode('2D');
      } else if (hash === '#3d-plot-view') {
        setViewMode('3D');
      }

      // Remove the leading '#' and use getElementById (supports IDs starting with a digit like '3d-plot-view')
      const elementId = decodeURIComponent(hash.slice(1));
      const targetEl = document.getElementById(elementId);

      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    };

    handleHashScroll();
    window.addEventListener('hashchange', handleHashScroll);
    return () => window.removeEventListener('hashchange', handleHashScroll);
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

  // Reset filters and restore default plot selection
  const handleResetView = () => {
    setSelectedAvailability('All');
    setSelectedSectionFilter('All');
    setSearchQuery('');
    const defaultPlot =
      plots.find((p) => p.plotNumber === 'A-12') || plots[0] || null;
    setSelectedPlot(defaultPlot);
  };

  // Smooth scroll to the 3D Explorer when clicking the Hero CTA
  const scrollToExplorer = () => {
    setViewMode('3D');
    explorerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Compute dynamic status counts (only shown if `isVerifiedInventory` is true)
  const counts = {
    All: plots.length,
    Available: plots.filter((p) => p.availability === 'Available').length,
    Booked: plots.filter((p) => p.availability === 'Booked').length,
    Sold: plots.filter((p) => p.availability === 'Sold').length,
  };

  // Filtered plots for the bottom #plot-details directory table
  const filteredDirectoryPlots = plots.filter((plot) => {
    const matchesAvailability =
      selectedAvailability === 'All' ||
      plot.availability === selectedAvailability;
    const matchesSection =
      selectedSectionFilter === 'All' || plot.section === selectedSectionFilter;
    return matchesAvailability && matchesSection;
  });

  const sectionsList = [
    'All',
    'Section A',
    'Section B',
    'Section C',
    'Section D',
    'Section E',
    'Section F',
  ];

  return (
    <div className="min-h-screen divide-y divide-[#0B211C]/10 bg-[#F8F4EA] text-[#37443D]">
      {/* 1. HERO / INTRO BANNER */}
      <ExploreHero onExploreClick={scrollToExplorer} />

      {/* 2. QUICK SECTION NAVIGATION BAR (#master-plan) */}
      <section id="master-plan" className="scroll-mt-10 bg-[#FDFBF6]/80 py-5">
        <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-6 lg:px-0">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
                Layout Overview
              </span>
              <h2 className="font-serif text-xl font-bold text-[#0B211C] sm:text-2xl">
                Manodhya Residency Plot Layout
              </h2>
            </div>

            {/* Anchor Jump Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#3d-plot-view"
                onClick={() => setViewMode('3D')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  viewMode === '3D'
                    ? 'border-[#0B211C] bg-[#0B211C] text-white shadow-sm'
                    : 'border-[#C9A24A]/50 bg-[#F8F4EA] text-[#0B211C] hover:bg-[#EFE6D2]'
                }`}
              >
                <Box className="h-3.5 w-3.5 text-[#E6C56A]" />
                <span>3D Plot View</span>
              </a>

              <a
                href="#3d-plot-view"
                onClick={() => setViewMode('2D')}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  viewMode === '2D'
                    ? 'border-[#0B211C] bg-[#0B211C] text-white shadow-sm'
                    : 'border-[#C9A24A]/50 bg-[#F8F4EA] text-[#0B211C] hover:bg-[#EFE6D2]'
                }`}
              >
                <span>2D Master Plan</span>
              </a>

              <a
                href="#plot-details"
                className="inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/50 bg-[#F8F4EA] px-4 py-2 text-xs font-semibold text-[#0B211C] transition-all hover:bg-[#EFE6D2]"
              >
                <Layers className="h-3.5 w-3.5 text-[#8A6621]" />
                <span>Plot Specifications</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D PLOT VIEW & SIDEBARS (#3d-plot-view) */}
      <section
        id="3d-plot-view"
        ref={explorerRef}
        className="scroll-mt-28 py-10 md:py-14 lg:py-10"
      >
        <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-6 lg:px-0">
          {loading ? (
            <div className="flex h-[560px] items-center justify-center rounded-[22px] border border-[#C9A24A]/35 bg-[#FDFBF6] text-base font-semibold text-[#0B211C]">
              Loading Interactive 3D Colony Layout...
            </div>
          ) : (
            <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
              {/* LEFT SIDEBAR: Filters, Search & View Mode */}
              <div className="min-w-0 lg:col-span-3 xl:col-span-2">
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

              {/* CENTER: Real-Time 3D Colony Scene or 2D Schematic Plan */}
              <div className="min-w-0 lg:col-span-6 xl:col-span-7">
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

              {/* RIGHT SIDEBAR: Dynamic Plot Details Panel */}
              <div className="min-w-0 lg:col-span-3 xl:col-span-3">
                <PlotDetailsPanel
                  selectedPlot={selectedPlot}
                  onClearSelection={() => setSelectedPlot(null)}
                  onOpenEnquiry={(plot) => setEnquiryPlot(plot)}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. PLOT SPECIFICATIONS DIRECTORY SECTION (#plot-details) */}
      <section id="plot-details" className="scroll-mt-28 pt-14 md:pt-20 lg:pt-10">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              as="h2"
              eyebrow="Specifications"
              title="Plot Details & Layout Reference"
              description="Review individual plot references, dimensions, facing, and current availability status. Submit a direct enquiry to request verified details from the project team."
            />

            {/* Section Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {sectionsList.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSelectedSectionFilter(sec)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedSectionFilter === sec
                      ? 'border-[#0B211C] bg-[#0B211C] text-white'
                      : 'border-[#C9A24A]/40 bg-[#FDFBF6] text-[#0B211C] hover:bg-[#EFE6D2]'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Plot Specifications Grid / Table (No Public Pricing) */}
          <div className="mt-8 overflow-hidden rounded-[22px] border border-[#C9A24A]/40 bg-[#FDFBF6] shadow-[0_12px_32px_-8px_rgba(11,33,28,0.08)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-[#C9A24A]/30 bg-[#F2E9D5]/70 font-serif text-[#0B211C]">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Plot Number</th>
                    <th className="px-5 py-3.5 font-bold">Section</th>
                    <th className="px-5 py-3.5 font-bold">Plot Area</th>
                    <th className="px-5 py-3.5 font-bold">Dimensions (L × W)</th>
                    <th className="px-5 py-3.5 font-bold">Facing</th>
                    <th className="px-5 py-3.5 font-bold">Availability</th>
                    <th className="px-5 py-3.5 text-right font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C9A24A]/15">
                  {filteredDirectoryPlots.slice(0, 12).map((plot) => {
                    const isSelected = selectedPlot?.id === plot.id;
                    return (
                      <tr
                        key={plot.id}
                        onClick={() => {
                          setSelectedPlot(plot);
                          explorerRef.current?.scrollIntoView({
                            behavior: 'smooth',
                          });
                        }}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#DCE8DF]/70 font-semibold'
                            : 'hover:bg-[#F8F4EA]'
                        }`}
                      >
                        <td className="px-5 py-3.5 font-bold text-[#0B211C]">
                          {plot.plotNumber}
                        </td>
                        <td className="px-5 py-3.5">{plot.section}</td>
                        <td className="px-5 py-3.5">{plot.areaSqFt}</td>
                        <td className="px-5 py-3.5">
                          {plot.length} × {plot.width}
                        </td>
                        <td className="px-5 py-3.5">{plot.facing}</td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              plot.availability === 'Available'
                                ? 'bg-[#E6F4EA] text-[#1B5E20]'
                                : plot.availability === 'Booked'
                                ? 'bg-[#FEF3D6] text-[#7A4F01]'
                                : 'bg-[#FDE8E8] text-[#8B1E1E]'
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                plot.availability === 'Available'
                                  ? 'bg-[#2E8B22]'
                                  : plot.availability === 'Booked'
                                  ? 'bg-[#E5A93B]'
                                  : 'bg-[#C93B3B]'
                              }`}
                            />
                            {plot.availability}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEnquiryPlot(plot);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A] bg-[#F8F4EA] px-3.5 py-1.5 text-xs font-semibold text-[#0B211C] transition-colors hover:bg-[#0B211C] hover:text-white"
                          >
                            <MessageSquare className="h-3.5 w-3.5 text-[#8A6621]" />
                            <span>Enquire</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Footer Verification Notice */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C9A24A]/25 bg-[#F9F2E2] px-5 py-3 text-xs text-[#37443D]">
              <span className="flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-[#8A6621]" />
                <span>
                  Click any row to highlight and focus that plot inside the 3D
                  Colony View above. Public plot prices are not displayed online.
                </span>
              </span>
              <span className="flex items-center gap-1 font-semibold text-[#0B211C]">
                <CheckCircle2 className="h-4 w-4 text-[#2E8B22]" />
                <span>Subject to Project Team Confirmation</span>
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. PLOT ENQUIRY MODAL */}
      {enquiryPlot && (
        <PlotEnquiryForm
          plot={enquiryPlot}
          onClose={() => setEnquiryPlot(null)}
        />
      )}
    </div>
  );
}
