// src/components/explore/ExploreHero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Box, ArrowRight, Calendar } from 'lucide-react';
import ResponsiveImage from '../ui/ResponsiveImage';

import heroEntranceImg from '../../assets/about/manodhya-entrance-gate.webp';

export default function ExploreHero({ onExploreClick }) {
  return (
    <section className="relative isolate min-h-[400px] w-full overflow-hidden border-b border-[#C9A24A]/25 bg-[#F8F4EA] lg:min-h-[450px]">
      <div className="absolute inset-0 z-0">
        <ResponsiveImage
          src={heroEntranceImg}
          alt="Manodhya Residency Grand Entrance"
          className="h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
        />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#F8F4EA] via-[#F8F4EA]/75 to-[#F8F4EA]/10 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F4EA]/95 via-[#F8F4EA]/85 to-[#F8F4EA]/35 lg:hidden" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[650px] max-w-[1400px] items-center px-0 py-16 sm:py-20 lg:min-h-[680px] lg:py-20">
        <div className="grid w-full grid-cols-1 items-center lg:grid-cols-12">
          
          {/* Left Content Column */}
          <div className="relative z-10 flex flex-col justify-center px-4 py-10 sm:px-8 lg:col-span-6 lg:py-16 xl:pl-12">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-[#37443D]">
              <Link to="/" className="hover:text-[#0B211C]">
                Home
              </Link>
              <span className="mx-2 text-[#C9A24A]">/</span>
              <span className="font-semibold text-[#0B211C]">Explore Plots</span>
            </nav>

            {/* Eyebrow */}
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
                EXPLORE THE MASTER PLAN
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-[#0B211C] sm:text-5xl">
              <span className="block">Find Your Place</span>
              <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                on the Map.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              Explore the Manodhya Residency colony layout through an interactive
              view designed to help you discover individual plots. Select a plot
              to review the details currently confirmed by the project team,
              then enquire for more information or request a site visit.
            </p>

            {/* Supporting Bold Italic Line */}
            <p className="mt-3 text-sm font-semibold italic text-[#0B211C]">
              Explore the layout. Review the details. Take the next step with confidence.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#0B211C] px-6 py-3 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:bg-[#18352C]"
              >
                <Box className="h-4 w-4 text-[#E6C56A]" />
                <span>Explore the 3D Layout</span>
                <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <Link
                to="/contact#book-site-visit"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6] px-6 py-3 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:bg-[#F3E9D2]"
              >
                <Calendar className="h-4 w-4 text-[#8A6621]" />
                <span>Book a Site Visit</span>
              </Link>
            </div>

            {/* Microcopy */}
            {/* <div className="mt-4 flex items-center gap-2 text-xs text-[#37443D]/90">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#8A6621]" />
              <span>
                Plot details and availability are subject to confirmation by the
                authorized project team.
              </span>
            </div> */}
          </div>

        </div>
      </div>
    </section>
  );
}