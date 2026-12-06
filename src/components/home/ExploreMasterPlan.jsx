import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import {
  Box,
  ArrowRight,
  Calendar,
  Search,
  SlidersHorizontal,
  FileText,
  Ruler,
  MessageSquare,
} from 'lucide-react';

// 1. Update this filename/path to match the exact master-plan image inside src/assets/hero/
import masterPlanImage from '../../assets/hero/master-plan-aerial.webp';

// Visual-only preview controls for the lower-left floating panel (No "2D Plan" included)
const PREVIEW_CONTROLS = [
  { id: '3d-view', label: '3D View', icon: Box, isActive: true },
  // { id: 'plot-search', label: 'Plot Search', icon: Search, isActive: false },
  // { id: 'filters', label: 'Filters', icon: SlidersHorizontal, isActive: false },
];

// Illustrative preview rows for the floating plot card (treated strictly as a UI preview)
const PLOT_PREVIEW_DETAILS = [
  { label: 'Plot Size', value: 'Verified on Request' },
  { label: 'Dimensions', value: 'As per Master Plan' },
  { label: 'Facing', value: 'Multiple Options' },
];

// 5-item bottom feature strip data
const MASTER_PLAN_FEATURES = [
  {
    id: 'interactive-view',
    title: 'Interactive Colony View',
    subtitle: 'Explore the layout in 3D',
    icon: Box,
  },
  {
    id: 'find-plot',
    title: 'Find Your Plot',
    subtitle: 'Search by plot number',
    icon: Search,
  },
  {
    id: 'verified-info',
    title: 'Verified Plot Information',
    subtitle: 'Get confirmed details',
    icon: FileText,
  },
  {
    id: 'dimensions',
    title: 'Plot Dimensions & Details',
    subtitle: 'Check size, facing and more',
    icon: Ruler,
  },
  {
    id: 'direct-enquiry',
    title: 'Direct Plot Enquiry',
    subtitle: 'Submit an enquiry by plot',
    icon: MessageSquare,
  },
];

export default function ExploreMasterPlan() {
  const shouldReduceMotion = useReducedMotion();

  // Simple, readable Framer Motion variants
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: 'easeOut' },
    },
  };

  const fadeIn = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.75, ease: 'easeOut' },
    },
  };

  const cardEntrance = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: shouldReduceMotion ? 0 : 0.25, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F4EA] py-0 md:py-0 lg:py-5 text-[#37443D]">
      {/* Subtle Warm Radial Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_25%,rgba(201,162,74,0.12),transparent_45%),radial-gradient(circle_at_88%_70%,rgba(24,53,44,0.07),transparent_50%)]"
      />

      {/* Decorative Left Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 420"
        fill="none"
        className="pointer-events-none absolute -left-8 top-14 hidden w-44 opacity-25 lg:block text-[#18352C]"
      >
        <path
          d="M15 390C45 280 75 170 135 45"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M50 285C20 265 10 235 30 215C55 230 65 260 50 285Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M75 220C105 210 125 185 110 160C85 170 70 195 75 220Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M92 160C62 140 52 110 72 90C97 105 107 135 92 160Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Decorative Top-Right Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 420"
        fill="none"
        className="pointer-events-none absolute -right-6 top-4 hidden w-48 opacity-25 lg:block text-[#18352C]"
      >
        <path
          d="M195 360C165 250 130 140 65 25"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M150 240C180 220 190 190 170 170C145 185 135 215 150 240Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M122 175C92 165 72 140 87 115C112 125 127 150 122 175Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Main Content Container (Max Width 1500px) */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-12 lg:px-12">
        {/* Two-Column Layout: Left Text (~40%) & Right Master Plan Image (~60%) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          
          {/* LEFT COLUMN: Content & CTAs (5 of 12 columns on desktop) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5"
          >
            {/* Eyebrow with Short Gold Line */}
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621] sm:text-sm">
                EXPLORE YOUR POSSIBILITIES
              </span>
            </div>

            {/* Main Heading (H2) */}
            <h2 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[54px]">
              <span className="block">Your Space</span>
              {/* <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                Your Vision.
              </span> */}
              <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                Your Future
              </span>
            </h2>

            {/* Body Copy */}
            <p className="mt-6 mb-4 text-base leading-relaxed text-[#37443D] sm:text-[16.5px]">
              Every great home{' '}
              <strong className="font-semibold text-[#0B211C]">begins</strong>{' '}
              with the{' '}
              <strong className="font-semibold text-[#0B211C]">
                right place
              </strong>
              . Explore the{' '}
              <strong className="font-semibold text-[#0B211C]">
                Manodhya Residency
              </strong>{' '}
              master plan through an interactive layout designed to give you a
              closer look at the colony, its plots and the overall development
              plan.
            </p>

            <p className="mb-4 text-base leading-relaxed text-[#37443D] sm:text-[16.5px]">
              Discover individual plot locations, explore their layout
              references and review verified information before taking the next
              step towards your investment.
            </p>

            {/* Supporting Paragraph */}
            <p className="mb-8 text-base leading-relaxed text-[#37443D] sm:text-[16.5px]">
              From locating a preferred plot to understanding its details,
              explore the layout at your own pace. Our interactive plot
              experience makes discovering your future space simpler and more
              convenient.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-col items-stretch gap-3.5 sm:flex-row sm: flex-wrap sm:items-center">
              {/* Primary CTA */}
              <Link
                to="/explore-plots"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-6 py-3.5 text-sm font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.6)] sm:text-[15px]"
              >
                <Box className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:scale-105" />
                <span>Explore Interactive Plots</span>
                <ArrowRight className="h-4 w-4 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Secondary CTA */}
              {/* <Link
                to="/contact#book-site-visit"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6]/80 px-6 py-3.5 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B211C] hover:bg-[#FDFBF6] sm:text-[15px]"
              >
                <Calendar className="h-4 w-4 text-[#18352C] transition-transform duration-300 group-hover:scale-105" />
                <span>Schedule a Site Visit</span>
              </Link> */}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Master Plan Image with Square Corners & Overlays (7 of 12 columns) */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full">
              {/* Decorative Double-Layer Gold Frame Behind Image (Square Corners to match Image) */}
              <div
                aria-hidden="true"
                className="pointer-events-none rounded-3xl absolute -left-3 -top-3 hidden h-full w-full border border-[#C9A24A]/65 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none rounded-3xl absolute -top-5 left-4 right-5 hidden h-full border border-[#C9A24A]/40 sm:block"
              />

              {/* Main Rectangular Master-Plan Image Wrapper (STRICTLY SQUARE CORNERS: rounded-none) */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-3xl border-2 border-[#C9A24A]/80 bg-[#0B211C] shadow-[0_22px_55px_rgba(11,33,28,0.22)]"
              >
                {/* Master Plan Aerial Image */}
                <ResponsiveImage
                  src={masterPlanImage}
                  alt="Manodhya Residency Aerial Master Plan"
                  className="aspect-[16/11] w-full rounded-none object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:aspect-[16/10]"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />

                {/* Subtle Edge Gradient for Overlay Contrast */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/45 via-transparent to-[#0B211C]/15" />

                {/* Compass North Indicator Badge (Top Right Corner) */}
                <div
                  aria-hidden="true"
                  className="absolute right-3 top-3 z-20 hidden h-11 w-11 flex-col items-center justify-center rounded-full border border-[#E6C56A]/80 bg-[#0B211C]/85 text-[#E6C56A] shadow-md backdrop-blur-sm sm:flex"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current text-[#E6C56A]"
                  >
                    <path d="M12 2L16 14L12 11.5L8 14L12 2Z" />
                  </svg>
                  <span className="text-[10px] font-bold leading-none tracking-wider text-white">
                    N
                  </span>
                </div>

                {/* FLOATING PLOT INFORMATION CARD (Upper-Right Area) */}
                <motion.div
                  variants={cardEntrance}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="relative z-20 m-3 rounded-2xl border border-[#C9A24A]/45 bg-[#FDFBF6]/95 p-4 text-[#0B211C] shadow-[0_15px_35px_rgba(11,33,28,0.28)] backdrop-blur-md sm:absolute sm:right-16 sm:top-4 sm:m-0 sm:w-64 sm:p-4"
                >
                  {/* Card Header: Sample Plot Label + Preview Status Badge */}
                  <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#C9A24A]/20 pb-2.5">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#8A6621]">
                        Interactive Preview
                      </span>
                      <h3 className="font-serif text-base font-bold text-[#0B211C]">
                        Selected Plot View
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#2E7D32]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B5E20] border border-[#2E7D32]/30">
                      Preview
                    </span>
                  </div>

                  {/* Plot Details List (Generic Preview Info) */}
                  <div className="space-y-1.5 text-xs">
                    {PLOT_PREVIEW_DETAILS.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between text-[#37443D]"
                      >
                        <span className="font-medium">{item.label}</span>
                        <span className="font-semibold text-[#0B211C]">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Card CTA Button */}
                  <Link
                    to="/explore-plots"
                    className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-4 py-2 text-xs font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:brightness-105"
                  >
                    <span>View Plot Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </motion.div>

                {/* FLOATING IMAGE CONTROLS (Lower-Left Area - Visual Preview Only, NO 2D Plan) */}
                <div
                  aria-label="Master plan preview controls"
                  className="relative z-20 mx-3 mb-3 flex flex-row items-center justify-around gap-1.5 rounded-2xl border border-[#C9A24A]/40 bg-[#FDFBF6]/95 p-1.5 shadow-[0_12px_30px_rgba(11,33,28,0.25)] backdrop-blur-md sm:absolute sm:bottom-4 sm:left-4 sm:m-0 sm:w-40 sm:flex-col sm:items-stretch sm:p-2"
                >
                  {PREVIEW_CONTROLS.map((control) => {
                    const ControlIcon = control.icon;
                    return (
                      <Link
                        key={control.id}
                        to="/explore-plots"
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                          control.isActive
                            ? 'bg-[#0B211C] text-[#F8F4EA] shadow-sm'
                            : 'text-[#0B211C] hover:bg-[#C9A24A]/15'
                        }`}
                      >
                        <ControlIcon
                          className={`h-4 w-4 shrink-0 ${
                            control.isActive ? 'text-[#E6C56A]' : 'text-[#18352C]'
                          }`}
                        />
                        <span className="truncate">{control.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM 5-ITEM FEATURE STRIP */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-12 rounded-[26px] border border-[#C9A24A]/45 bg-[#FDFBF6]/95 px-5 py-7 shadow-[0_15px_40px_-10px_rgba(11,33,28,0.08)] backdrop-blur-sm sm:px-8 sm:py-8 lg:mt-14"
        >
          <div className="grid grid-cols-1 divide-y divide-[#C9A24A]/25 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {MASTER_PLAN_FEATURES.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className={`flex items-center gap-3.5 py-4 first:pt-0 last:pb-0 sm:py-3 lg:py-1 ${
                    index === 0
                      ? 'lg:pr-4 xl:pr-6'
                      : index === MASTER_PLAN_FEATURES.length - 1
                      ? 'lg:pl-4 xl:pl-6'
                      : 'lg:px-4 xl:px-6'
                  }`}
                >
                  {/* Circular Light-Gold Icon Badge */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/35 bg-gradient-to-br from-[#F5E7C6] to-[#EAD29C] text-[#7A5416] shadow-inner">
                    <FeatureIcon className="h-5 w-5 stroke-[1.75]" />
                  </div>

                  {/* Feature Title & Subtitle */}
                  <div className="min-w-0">
                    <h3 className="font-serif text-[15px] font-bold leading-snug text-[#0B211C] xl:text-base">
                      {feature.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#37443D]/90">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}