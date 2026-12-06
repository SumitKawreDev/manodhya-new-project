import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import {
  Info,
  MessageSquare,
  ArrowRight,
  Route,
  Zap,
  Droplet,
  Sprout,
  Building2,
} from 'lucide-react';

// 1. Update these 6 filenames to match the exact filenames in your src/assets/hero/ folder
import mainAmenitiesImg from '../../assets/hero/amenities-main.webp';
import internalRoadsImg from '../../assets/hero/internal-roads.webp';
import electricityImg from '../../assets/hero/electricity.webp';
import drainageImg from '../../assets/hero/drainage.webp';
import greenAreasImg from '../../assets/hero/green-areas.webp';
import otherFacilitiesImg from '../../assets/hero/other-facilities.webp';

// Optional: If your project uses a shared Container component, uncomment below
// import Container from './Container';

// Helper object for status badge styling.
// Supports: 'Existing' | 'Under Development' | 'Proposed' | neutral default
const STATUS_BADGE_STYLES = {
  Existing: 'bg-[#2E8B22] text-white border-[#43A047]',
  'Under Development': 'bg-[#E5B23A] text-[#0B211C] border-[#F0C965]',
  Proposed: 'bg-[#D6D9D8] text-[#1E2622] border-[#E4E7E6]',
  Default: 'bg-[#FDFBF6]/95 text-[#37443D] border-[#C9A24A]/50',
};

// 5 Amenity Cards Data Array
// NOTE: Replace `status` with 'Existing', 'Under Development', or 'Proposed'
// once officially confirmed by the project team.
const AMENITY_CARDS = [
  {
    id: 'internal-roads',
    title: 'Internal Roads',
    description:
      'Well-planned internal roads for smooth connectivity within the colony.',
    image: internalRoadsImg,
    icon: Route,
    status: 'Status on Confirmation', // Change to 'Existing' when confirmed
  },
  {
    id: 'electricity',
    title: 'Electricity',
    description:
      'Provision for a reliable electricity network across the project.',
    image: electricityImg,
    icon: Zap,
    status: 'Status on Confirmation', // Change to 'Under Development' when confirmed
  },
  {
    id: 'drainage',
    title: 'Drainage',
    description:
      'Planned drainage system for a clean and well-maintained environment.',
    image: drainageImg,
    icon: Droplet,
    status: 'Status on Confirmation', // Change to 'Under Development' when confirmed
  },
  {
    id: 'green-areas',
    title: 'Green Areas / Garden',
    description:
      'Landscaped green spaces for a healthier and more peaceful lifestyle.',
    image: greenAreasImg,
    icon: Sprout,
    status: 'Status on Confirmation', // Change to 'Existing' when confirmed
  },
  {
    id: 'other-facilities',
    title: 'Other Confirmed Facilities',
    description: 'Additional facilities as per approved project plan.',
    image: otherFacilitiesImg,
    icon: Building2,
    status: 'Status on Confirmation', // Change to 'Proposed' when confirmed
  },
];

export default function AmenitiesInfrastructure() {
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

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  // Helper function to pick the right badge color class
  const getBadgeStyle = (statusText) => {
    return STATUS_BADGE_STYLES[statusText] || STATUS_BADGE_STYLES.Default;
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F4EA] py-16 md:py-24 lg:py-28 text-[#37443D]">
      {/* Subtle Warm Radial Gradient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(201,162,74,0.12),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(24,53,44,0.06),transparent_50%)]"
      />

      {/* Decorative Left Edge Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 420"
        fill="none"
        className="pointer-events-none absolute -left-8 top-1/4 hidden w-44 opacity-25 lg:block text-[#18352C]"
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

      {/* Decorative Upper-Right Corner Botanical Leaf SVG */}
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

      {/* Decorative Lower-Right Edge Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 300"
        fill="none"
        className="pointer-events-none absolute -right-6 bottom-4 hidden w-40 opacity-20 lg:block text-[#18352C]"
      >
        <path
          d="M180 280C150 200 120 120 70 40"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M140 190C165 175 175 150 155 130C135 145 125 170 140 190Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M110 130C85 120 70 100 85 80C105 90 115 110 110 130Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Main Content Container (Max Width 1500px) */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-12 lg:px-12">
        {/* TOP SECTION: Two-Column Layout (Left ~40%, Right ~60%) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          
          {/* LEFT COLUMN (5 of 12 columns on desktop) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5 lg:relative lg:-top-8 xl:-top-7"
          >
            {/* Eyebrow with Small Gold Horizontal Line */}
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621] sm:text-sm">
                THOUGHTFUL PLANNING
              </span>
            </div>

            {/* Main Serif Heading */}
            <h2 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[54px]">
              <span className="block">Designed Around</span>
              <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                Everyday Living.
              </span>
            </h2>

            {/* Description Paragraph */}
            <p className="mt-6 mb-6 text-base leading-relaxed text-[#37443D] sm:text-[17px]">
              Explore the amenities and{' '}
              <strong className="font-semibold text-[#0B211C]">
                infrastructure planned
              </strong>{' '}
              for{' '}
              <strong className="font-semibold text-[#0B211C]">
                Manodhya Residency
              </strong>
              . The project team can provide current, verified information about
              each facility and its development status.
            </p>

            {/* Bordered Information Note Box */}
            <div className="mb-8 flex items-center gap-4 rounded-2xl border border-[#C9A24A]/45 bg-[#FDFBF6]/85 px-4 py-3.5 shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/35 bg-gradient-to-br from-[#F5E7C6] to-[#EAD29C] text-[#7A5416]">
                <Info className="h-5 w-5 stroke-[2]" />
              </div>
              <p className="text-sm leading-snug text-[#37443D] sm:text-[15px]">
                Facility details will be published after confirmation of their
                status and scope.
              </p>
            </div>

            {/* Gold Gradient Pill CTA Button */}
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3.5 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-7 py-3.5 text-base font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.6)]"
            >
              <MessageSquare className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:scale-105" />
              <span>Enquire About the Project</span>
              <ArrowRight className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* RIGHT COLUMN: Main Landscape Image with Double-Layer Gold Border (7 of 12 columns) */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full">
              {/* Thin Gold Double-Layer Decorative Borders Behind Main Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 hidden h-full w-full rounded-[22px] border border-[#C9A24A]/65 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 left-4 -right-2 -bottom-2 hidden rounded-[22px] border border-[#C9A24A]/40 sm:block"
              />

              {/* Main Amenities Image Wrapper */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-[20px] border-2 border-[#E6C56A]/70 bg-[#0B211C] shadow-[0_22px_55px_rgba(11,33,28,0.2)]"
              >
                <ResponsiveImage
                  src={mainAmenitiesImg}
                  alt="Manodhya Residency Amenities and Landscaped Gazebo"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                {/* Subtle Warm Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/25 via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Five Amenity Cards in a Single Row on Desktop */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:grid-cols-5"
        >
          {AMENITY_CARDS.map((card) => {
            const CardIcon = card.icon;
            return (
              <motion.div
                key={card.id}
                variants={fadeUp}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#C9A24A]/40 bg-[#FDFBF6] shadow-[0_12px_32px_-8px_rgba(11,33,28,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-8px_rgba(11,33,28,0.18)]"
              >
                {/* Top Image Area (~150px height on desktop) */}
                <div className="relative h-44 w-full overflow-hidden rounded-t-[19px] bg-[#18352C] xl:h-[150px]">
                  <ResponsiveImage
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="(min-width: 1280px) 20vw, (min-width: 640px) 50vw, 100vw"
                  />

                  {/* Subtle Dark Top/Bottom Gradient for Badge & Icon Contrast */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/35 via-transparent to-[#0B211C]/20" />

                  {/* Top-Right Status Badge */}
                  {card.status && (
                    <span
                      className={`absolute right-3 top-3 z-10 rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wide shadow-sm ${getBadgeStyle(
                        card.status
                      )}`}
                    >
                      {card.status}
                    </span>
                  )}
                </div>

                {/* Bottom Information Panel with Overlapping Circular Gold Icon Badge */}
                <div className="relative flex flex-1 flex-col px-4 pb-5 pt-3.5">
                  {/* Overlapping Circular Light-Gold Icon Badge (Left-Aligned as in Reference) */}
                  <div className=" -mt-10 mb-2 flex items-end gap-3">
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#FDFBF6] bg-gradient-to-br from-[#F7E9C8] to-[#E6C987] text-[#7A5416] shadow-md">
                      <CardIcon className="h-6 w-6 stroke-[1.75]" />
                    </div>

                    {/* Card Title Positioned Beside the Icon Badge */}
                    <h3 className="pb-0.5 font-serif text-[17px] font-bold leading-snug text-[#0B211C]">
                      {card.title}
                    </h3>
                  </div>

                  {/* Supporting Description Indented Under Title */}
                  <p className="pl-[68px] text-xs leading-relaxed text-[#37443D]/90 sm:text-[12.5px]">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}