
// src/pages/Amenities.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Home,
  Layers,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Settings,
  Info,
  Route,
  Zap,
  Droplet,
  Sprout,
  Headset,
  X,
  MessageSquare,
} from 'lucide-react';

// 1. Update these 5 filenames to match the exact assets in your src/assets/hero/ folder
import heroEntranceImg from '../assets/amenities/manodhya-entrance-gate.png';
import internalRoadsImg from '../assets/amenities/internal-roads.png';
import electricityImg from '../assets/amenities/electricity.png';
import drainageImg from '../assets/amenities/drainage.png';
import greenAreasImg from '../assets/amenities/green-areas.png';

// ============================================================================
// STATUS CONFIGURATION
// Set SHOW_CONFIRMED_STATUS_BADGES to `true` to display the exact status badges
// shown in the reference screenshot ('Existing', 'Under Development', 'Proposed'),
// or `false` to show a neutral 'Status Pending Confirmation' badge until verified.
// ============================================================================
const SHOW_CONFIRMED_STATUS_BADGES = true;

const STATUS_STYLES = {
  Existing: {
    pillBg: 'bg-[#E3F3E6] border-[#B6DFBE] text-[#14532D]',
    iconColor: 'text-[#167938]',
    icon: CheckCircle2,
  },
  'Under Development': {
    pillBg: 'bg-[#FBF0D9] border-[#EBD29B] text-[#6B4C0B]',
    iconColor: 'text-[#B37D14]',
    icon: Settings,
  },
  Proposed: {
    pillBg: 'bg-[#E1F0FA] border-[#B3D8F2] text-[#0F4C81]',
    iconColor: 'text-[#1E70B8]',
    icon: Layers,
  },
  Pending: {
    pillBg: 'bg-[#F3EFE4] border-[#C9A24A]/45 text-[#37443D]',
    iconColor: 'text-[#8A6621]',
    icon: Info,
  },
};

// Reusable Data Array for the 4 Main Amenities & Infrastructure Cards
const AMENITIES_DATA = [
  {
    id: 'internal-roads',
    title: 'Internal Roads',
    description:
      'Review the confirmed information about internal roads and access within the project. Details about road layout, surface, width and completion status will be provided by the project team.',
    detailsNote:
      'Internal colony roads are planned to connect individual plot sections with the main approach road. Contact the project team for confirmed road widths from the layout plan.',
    image: internalRoadsImg,
    icon: Route,
    status: 'Existing', // Configurable after client confirmation
  },
  {
    id: 'electricity-infrastructure',
    title: 'Electricity Infrastructure',
    description:
      'Find out about the electricity infrastructure planned or provided for the project, based on details confirmed by the project team.',
    detailsNote:
      'Provision for overhead/distribution network poles, transformer placement, and street illumination is subject to official utility planning and project team confirmation.',
    image: electricityImg,
    icon: Zap,
    status: 'Under Development', // Configurable after client confirmation
  },
  {
    id: 'drainage-infrastructure',
    title: 'Drainage Infrastructure',
    description:
      'Review the confirmed information about drainage infrastructure and its development status within the project.',
    detailsNote:
      'Roadside storm-water and colony drainage channels are planned along internal roads. Verify current phase wise execution status directly with the project team.',
    image: drainageImg,
    icon: Droplet,
    status: 'Proposed', // Configurable after client confirmation
  },
  {
    id: 'garden-green-areas',
    title: 'Garden & Green Areas',
    description:
      'Explore the confirmed information about garden or green areas associated with Manodhya Residency. Any proposed landscaped space should be clearly distinguished from an existing, completed facility.',
    detailsNote:
      'Designated open spaces and landscaped park pockets are earmarked as per the colony layout. Renderings are illustrative; confirm completed vs. proposed landscaping with the project team.',
    image: greenAreasImg,
    icon: Sprout,
    status: 'Under Development', // Configurable after client confirmation
  },
];

export default function Amenities() {
  const shouldReduceMotion = useReducedMotion();
  const [activeFacility, setActiveFacility] = useState(null);

  // Framer Motion Animation Presets
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const staggerGrid = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.14,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4EA] text-[#37443D]">
      {/* =====================================================================
          1. AMENITIES HERO SECTION (Split-Style Layout)
      ===================================================================== */}
      <section className="relative isolate min-h-[400px] w-full overflow-hidden border-b border-[#C9A24A]/25 bg-[#F8F4EA] lg:min-h-[450px]">
        {/* Full-bleed entrance image on desktop */}
        <div className="absolute inset-y-0 right-0 z-0 hidden w-[55%] lg:block">
          <img
            src={heroEntranceImg}
            alt="Manodhya Residency Entrance and Landscaping"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F4EA] via-[#F8F4EA]/40 to-transparent"
          />
        </div>

        {/* Top-Right Subtle Botanical Leaf Decoration */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 180"
          fill="none"
          className="pointer-events-none absolute right-0 top-0 z-20 hidden w-48 opacity-85 lg:block"
        >
          <path
            d="M220 0 C175 30, 140 60, 95 40"
            stroke="#3E6B24"
            strokeWidth="2"
          />
          <path
            d="M175 25 C150 5, 120 20, 130 48 C155 48, 170 35, 175 25 Z"
            fill="#5C8D32"
          />
          <path
            d="M140 45 C115 30, 90 45, 105 72 C125 68, 135 55, 140 45 Z"
            fill="#76A844"
          />
          <path
            d="M195 60 C170 45, 145 62, 160 90 C182 84, 190 72, 195 60 Z"
            fill="#4B7B28"
          />
        </svg>

        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Content Column */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative z-10 px-4 pt-28 pb-10 sm:px-8 sm:pt-32 sm:pb-12 lg:col-span-6 lg:pt-32 lg:pb-12 xl:pl-14"
            >
              {/* Breadcrumb: Home / Amenities */}
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#37443D]"
              >
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0B211C]"
                >
                  <Home className="h-3.5 w-3.5 text-[#8A6621]" />
                  <span>Home</span>
                </Link>
                <span className="text-[#C9A24A]">/</span>
                <span className="font-semibold text-[#0B211C]">Amenities</span>
              </nav>

              {/* Eyebrow */}
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#C9A24A]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
                  AMENITIES & INFRASTRUCTURE
                </span>
                <span className="h-[1.5px] w-8 bg-[#C9A24A]" />
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[54px]">
                <span className="block">Everyday Essentials.</span>
                <span className="relative mt-1 inline-block">
                  <span className="bg-gradient-to-r from-[#7D5618] via-[#B8892E] to-[#9A6F1E] bg-clip-text text-transparent">
                    Thoughtfully Considered.
                  </span>
                  {/* Subtle Gold Curved Accent Under "Considered." */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 210 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-2 right-2 w-40 text-[#C9A24A] sm:w-52"
                  >
                    <path
                      d="M4 11 Q105 2 206 9"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#2A3730] sm:text-[15.5px]">
                Explore the amenities and infrastructure information for
                Manodhya Residency. Each feature will be presented according to
                its confirmed status, helping you understand what is available,
                what is under development and what is proposed.
              </p>

              {/* Hero CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/about-project"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#0B2E1E] px-6 py-3.5 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
                >
                  <Layers className="h-4 w-4 text-[#E6C56A]" />
                  <span>Explore the Project</span>
                  <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/contact#book-site-visit"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6]/90 px-6 py-3.5 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3E9D2]"
                >
                  <Calendar className="h-4 w-4 text-[#8A6621]" />
                  <span>Book a Site Visit</span>
                </Link>
              </div>
            </motion.div>

            {/* Responsive entrance image below the content on mobile and tablet */}
            <div className="relative h-[220px] sm:h-[260px] lg:hidden">
              <img
                src={heroEntranceImg}
                alt="Manodhya Residency Entrance and Landscaping"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F4EA] via-transparent to-[#F8F4EA]/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. AMENITIES INTRODUCTION & 3. STATUS LEGEND
      ===================================================================== */}
      <section className="relative pt-14 pb-8 md:pt-20 md:pb-10">
        {/* Left Sunlit Foliage Branch Decoration */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 200"
          fill="none"
          className="pointer-events-none absolute -left-4 -top-6 z-0 w-40 opacity-85 sm:w-56"
        >
          <path
            d="M-10 20 C45 45, 95 70, 150 40"
            stroke="#5D8233"
            strokeWidth="2"
          />
          <path
            d="M30 30 C50 10, 82 20, 72 48 C48 48, 35 38, 30 30 Z"
            fill="#7DA848"
            fillOpacity="0.65"
          />
          <path
            d="M78 42 C102 22, 130 35, 115 62 C92 58, 82 48, 78 42 Z"
            fill="#95BF5B"
            fillOpacity="0.6"
          />
          <path
            d="M15 70 C40 55, 68 72, 50 100 C28 94, 20 82, 15 70 Z"
            fill="#689438"
            fillOpacity="0.55"
          />
        </svg>

        {/* Right Soft Blurred Leaf Shadow Watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 200"
          fill="none"
          className="pointer-events-none absolute -right-6 top-2 z-0 hidden w-56 opacity-25 blur-[2px] md:block"
        >
          <path
            d="M250 15 C195 50, 155 85, 105 55"
            stroke="#557235"
            strokeWidth="2.5"
          />
          <path
            d="M200 35 C175 15, 145 30, 155 60 C180 60, 195 45, 200 35 Z"
            fill="#6E8C49"
          />
          <path
            d="M155 55 C130 40, 105 55, 120 82 C140 78, 150 65, 155 55 Z"
            fill="#6E8C49"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-12">
          {/* Centered Section Introduction */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            {/* Eyebrow */}
            <div className="mb-3 flex items-center justify-center gap-3.5">
              <span className="h-[1.5px] w-10 bg-[#B68933]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
                PLANNED FOR THE PROJECT
              </span>
              <span className="h-[1.5px] w-10 bg-[#B68933]" />
            </div>

            {/* Heading with Gold "Planned." + Two-Leaf Sprout Accent */}
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#0B211C] sm:text-4xl lg:text-[46px]">
              Know What Is{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#8C621E] via-[#B8892E] to-[#966819] bg-clip-text text-transparent">
                  Planned.
                </span>
                {/* Gold Sprout Leaves on Top-Right of "Planned." */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 28"
                  fill="none"
                  className="pointer-events-none absolute -right-6 -top-3 h-6 w-6 text-[#C9A24A] sm:-right-7 sm:-top-3.5 sm:h-7 sm:w-7"
                >
                  <path
                    d="M12 22 C12 11, 22 4, 30 4 C29 14, 22 22, 12 22 Z"
                    fill="currentColor"
                  />
                  <path
                    d="M10 20 C4 14, 5 6, 11 2 C15 8, 14 15, 10 20 Z"
                    fill="currentColor"
                    fillOpacity="0.75"
                  />
                </svg>
              </span>
            </h2>

            {/* Main Description */}
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#2A3730] sm:text-[15.5px]">
              The details of a residential project matter. Manodhya
              Residency&apos;s amenities information is intended to help
              visitors review the facilities associated with the project and
              understand their current status. Details will be published only
              after confirmation by the project team.
            </p>

            {/* Supporting Italic Line */}
            <p className="mt-3.5 font-serif text-sm italic text-[#2A3730] sm:text-[15.5px]">
              Clear information about facilities, their status and the next
              steps for your enquiry.
            </p>
          </motion.div>

          {/* 3. HORIZONTAL STATUS LEGEND BAR */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto mt-8 max-w-4xl"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-[#C9A24A]/45 bg-[#FDFBF6]/95 px-5 py-3.5 shadow-[0_8px_24px_-8px_rgba(11,33,28,0.08)] sm:justify-between sm:px-8">
              {/* Left Label Pill */}
              <div className="flex items-center gap-4">
                <span className="rounded-full bg-[#F3E5C3] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#7A5416]">
                  STATUS LEGEND
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-6 w-[1px] bg-[#C9A24A]/45 sm:block"
                />
              </div>

              {/* Three Status Items: Existing (Green), Under Development (Gold), Proposed (Blue) */}
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
                {/* Existing */}
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E1F3E4] text-[#15803D]">
                    <CheckCircle2 className="h-5 w-5 stroke-[2.2]" />
                  </span>
                  <span className="text-sm font-bold text-[#0B211C]">
                    Existing
                  </span>
                </div>

                {/* Under Development */}
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF0D6] text-[#B47B12]">
                    <Settings className="h-5 w-5 stroke-[2]" />
                  </span>
                  <span className="text-sm font-bold text-[#0B211C]">
                    Under Development
                  </span>
                </div>

                {/* Proposed */}
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCEFFB] text-[#1D6FB8]">
                    <Layers className="h-5 w-5 stroke-[2]" />
                  </span>
                  <span className="text-sm font-bold text-[#0B211C]">
                    Proposed
                  </span>
                </div>
              </div>
            </div>

            {/* Required Disclaimer Note Below Status Legend */}
            <div className="mx-auto mt-3 flex max-w-3xl items-center justify-center gap-2 rounded-full border border-[#C9A24A]/30 bg-[#EFECE1]/90 px-4 py-2 text-center text-[11.5px] font-medium text-[#2A3730] sm:text-xs">
              <Info className="h-4 w-4 shrink-0 text-[#8A6621]" />
              <span>
                Only show status badges after the client has confirmed the
                status of each individual facility. Do not infer completion from
                a rendering or marketing creative.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          4–7. FOUR AMENITIES & INFRASTRUCTURE CARDS (2-Column Desktop Grid)
      ===================================================================== */}
      <section className="relative pt-8 md:pt-12">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-12">
          <motion.div
            variants={staggerGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7"
          >
            {AMENITIES_DATA.map((item) => {
              const FacilityIcon = item.icon;
              const activeStatusKey = SHOW_CONFIRMED_STATUS_BADGES
                ? item.status
                : 'Pending';
              const statusMeta =
                STATUS_STYLES[activeStatusKey] || STATUS_STYLES.Pending;
              const StatusIcon = statusMeta.icon;

              return (
                <motion.article
                  key={item.id}
                  variants={fadeUp}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -6,
                          transition: { duration: 0.28, ease: 'easeOut' },
                        }
                  }
                  className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[#C9A24A]/55 bg-[#FDFBF6] p-4 shadow-[0_12px_32px_-10px_rgba(11,33,28,0.1)] transition-all duration-300 hover:border-[#B68933] hover:shadow-[0_20px_42px_-12px_rgba(11,33,28,0.18)] sm:flex-row sm:items-stretch sm:gap-5 sm:p-5"
                >
                  {/* Left Facility Image */}
                  <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-[18px] bg-[#18352C] sm:h-auto sm:w-[42%]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/20 via-transparent to-transparent" />
                  </div>

                  {/* Right Content Column */}
                  <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0 sm:py-1">
                    <div>
                      {/* Top Row: Dark Green Icon Container + Status Pill Badge */}
                      <div className="flex items-start justify-between gap-2">
                        {/* Dark Forest-Green Square Icon Container */}
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A24A]/40 bg-gradient-to-b from-[#173F25] to-[#0B2314] text-[#E6C56A] shadow-sm transition-transform duration-300 group-hover:scale-105">
                          <FacilityIcon className="h-6 w-6 stroke-[1.75]" />
                        </div>

                        {/* Configurable Status Badge */}
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold leading-tight shadow-sm ${statusMeta.pillBg}`}
                        >
                          <StatusIcon
                            className={`h-3.5 w-3.5 shrink-0 ${statusMeta.iconColor}`}
                          />
                          <span>
                            {SHOW_CONFIRMED_STATUS_BADGES
                              ? item.status
                              : 'Pending Confirmation'}
                          </span>
                        </span>
                      </div>

                      {/* Facility Heading */}
                      <h3 className="mt-3.5 font-serif text-2xl font-bold leading-snug text-[#0B211C]">
                        {item.title}
                      </h3>

                      {/* Facility Description */}
                      <p className="mt-2 text-xs leading-relaxed text-[#37443D] sm:text-[13.5px]">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom View Details Interactive Trigger */}
                    <div className="mt-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveFacility(item)}
                        className="group/link inline-flex items-center gap-2 text-xs font-bold text-[#8A6218] transition-colors hover:text-[#0B211C] sm:text-sm"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      

      {/* =====================================================================
          FACILITY DETAILS MODAL (Opens when clicking "View Details ->")
      ===================================================================== */}
      <AnimatePresence>
        {activeFacility && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B211C]/70 p-4 backdrop-blur-sm"
            onClick={() => setActiveFacility(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[24px] border border-[#C9A24A]/60 bg-[#FDFBF6] text-[#0B211C] shadow-2xl"
            >
              <div className="relative h-48 w-full bg-[#18352C]">
                <img
                  src={activeFacility.image}
                  alt={activeFacility.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveFacility(null)}
                  aria-label="Close modal"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B211C]/80 text-white transition-colors hover:bg-[#0B211C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8A6621]">
                  FACILITY INFORMATION
                </span>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#0B211C]">
                  {activeFacility.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#37443D]">
                  {activeFacility.description}
                </p>
                <div className="mt-4 rounded-xl border border-[#C9A24A]/35 bg-[#F6EFE0] p-3.5 text-xs leading-relaxed text-[#2A3730]">
                  {activeFacility.detailsNote}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveFacility(null)}
                    className="rounded-full border border-[#C9A24A]/50 px-5 py-2.5 text-xs font-semibold text-[#0B211C] hover:bg-[#EFE6D2]"
                  >
                    Close
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B2E1E] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0B211C]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#E6C56A]" />
                    <span>Enquire About This Facility</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}