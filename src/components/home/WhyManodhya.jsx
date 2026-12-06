import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import {
  Map,
  FileText,
  MessageSquare,
  Users,
  ArrowRight,
} from 'lucide-react';

// 1. Update these 5 filenames to match the exact filenames in your src/assets/hero/ folder
import mainEntranceImg from '../../assets/hero/manodhya-entrance-gate.webp';
import exploreLayoutImg from '../../assets/hero/explore-layout-aerial.webp';
import confirmedDetailsImg from '../../assets/hero/review-confirmed-details.webp';
import plotEnquiryImg from '../../assets/hero/request-plot-information.webp';
import connectTeamImg from '../../assets/hero/connect-project-team.webp';

// Optional: If your project has a shared Container component, uncomment below
// import Container from './Container';

// Data for the 4 compact horizontal value points in the left column
const VALUE_POINTS = [
  {
    id: 'val-layout',
    label: 'Explore the Layout',
    icon: Map,
  },
  {
    id: 'val-details',
    label: 'Review Confirmed Details',
    icon: FileText,
  },
  {
    id: 'val-enquiry',
    label: 'Request Plot Information',
    icon: MessageSquare,
  },
  {
    id: 'val-connect',
    label: 'Connect With the Project Team',
    icon: Users,
  },
];

// Data for the 4 numbered bottom cards
const STEP_CARDS = [
  {
    id: 'step-01',
    number: '01',
    title: 'Explore the Layout',
    description:
      'View the interactive master plan to understand plot locations and layout details.',
    image: exploreLayoutImg,
    icon: Map,
  },
  {
    id: 'step-02',
    number: '02',
    title: 'Review Confirmed ',
    description:
      'Check the latest, verified information about available plots, facilities and project updates.',
    image: confirmedDetailsImg,
    icon: FileText,
  },
  {
    id: 'step-03',
    number: '03',
    title: 'Request Plot Info',
    description:
      'Share your interest for specific plots and get information directly from the project team.',
    image: plotEnquiryImg,
    icon: MessageSquare,
  },
  {
    id: 'step-04',
    number: '04',
    title: 'Connect With the Project Team',
    description:
      'Plan a site visit and speak with the project team for further assistance.',
    image: connectTeamImg,
    icon: Users,
  },
];

export default function WhyManodhya() {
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

  const staggerGroup = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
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

      {/* Decorative Lower-Left & Lower-Right Botanical Accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 260"
        fill="none"
        className="pointer-events-none absolute -left-6 bottom-6 hidden w-36 opacity-20 lg:block text-[#18352C]"
      >
        <path
          d="M15 240C40 170 70 100 115 35"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M45 170C20 155 15 130 30 115C50 125 60 150 45 170Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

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
      </svg>

      {/* Main Content Container (Max Width 1500px) */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-12 lg:px-12">
        {/* TOP SECTION: Two-Column Layout (Left ~40%, Right ~60%) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          
          {/* LEFT CONTENT COLUMN (5 of 12 columns on desktop) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5 lg:relative lg:-top-6 xl:-top-10"
          >
            {/* Eyebrow with Short Decorative Gold Line */}
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621] sm:text-sm">
                WHY EXPLORE MANODHYA
              </span>
            </div>

            {/* Main Serif Heading (H2) */}
            <h2 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[56px]">
              <span className="block">Clarity at</span>
              <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                Every Step.
              </span>
            </h2>

            {/* Body Copy with Required Bold Emphasis */}
            <p className="mt-6 mb-7 text-base leading-relaxed text-[#37443D] sm:text-[16.5px]">
              Choosing a plot begins with understanding the layout, checking the
              details and knowing whom to contact.{' '}
              <strong className="font-semibold text-[#0B211C]">
                Manodhya Residency&apos;s
              </strong>{' '}
              website is designed to make those steps easier through an{' '}
              <strong className="font-semibold text-[#0B211C]">
                interactive master plan
              </strong>
              ,{' '}
              <strong className="font-semibold text-[#0B211C]">
                plot-specific enquiries
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-[#0B211C]">
                direct site-visit requests
              </strong>
              .
            </p>

            {/* FOUR COMPACT VALUE POINTS ROW */}
            <motion.div
              variants={staggerGroup}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mb-8 grid grid-cols-2 gap-y-4 gap-x-3 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-[#C9A24A]/35"
            >
              {VALUE_POINTS.map((point, index) => {
                const PointIcon = point.icon;
                return (
                  <motion.div
                    key={point.id}
                    variants={fadeUp}
                    className={`flex items-center gap-2.5 ${
                      index === 0
                        ? 'sm:pr-3'
                        : index === VALUE_POINTS.length - 1
                        ? 'sm:pl-3'
                        : 'sm:px-3'
                    }`}
                  >
                    {/* Circular Light-Gold Icon Badge */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/40 bg-gradient-to-br from-[#F6E8C8] to-[#EAD19B] text-[#7A5416] shadow-sm">
                      <PointIcon className="h-4 w-4 stroke-[2]" />
                    </div>
                    <span className="text-[11.5px] font-semibold leading-tight text-[#0B211C] xl:text-xs">
                      {point.label}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Primary CTA Button */}
            <Link
              to="/explore-plots"
              className="group inline-flex w-full items-center justify-center gap-3.5 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-8 py-3.5 text-base font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.6)] sm:w-auto"
            >
              <span>Explore Available Plots</span>
              <ArrowRight className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* RIGHT COLUMN: Main Project Entrance Image (7 of 12 columns) */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full">
              {/* Decorative Double-Layer Gold Frame Behind Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 hidden h-full w-full rounded-[22px] border border-[#C9A24A]/65 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 left-4 -right-2 -bottom-2 hidden rounded-[22px] border border-[#C9A24A]/40 sm:block"
              />

              {/* Main Entrance Image Wrapper */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-[20px] border-2 border-[#E6C56A]/75 bg-[#0B211C] shadow-[0_22px_55px_rgba(11,33,28,0.22)]"
              >
                <ResponsiveImage
                  src={mainEntranceImg}
                  alt="Manodhya Residency Architectural Entrance Gate"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                {/* Subtle Warm Bottom Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/25 via-transparent to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Four Numbered Cards in One Row on Desktop */}
        <motion.div
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6"
        >
          {STEP_CARDS.map((card) => {
            const StepIcon = card.icon;
            return (
              <motion.div
                key={card.id}
                variants={fadeUp}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#C9A24A]/40 bg-[#FDFBF6] shadow-[0_12px_32px_-8px_rgba(11,33,28,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-8px_rgba(11,33,28,0.18)]"
              >
                {/* Top Landscape Image Area (~170px desktop height) */}
                <div className="relative h-44 w-full overflow-hidden rounded-t-[19px] bg-[#18352C] lg:h-[170px]">
                  <ResponsiveImage
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/30 via-transparent to-transparent" />
                </div>

                {/* Bottom Content Panel with Overlapping Number + Gold Icon Badge */}
                <div className="relative flex flex-1 flex-col px-4 pb-5 pt-3">
                  {/* Overlapping Number + Icon Row + Card Heading */}
                  <div className="-mt-9 mb-2.5 flex items-end gap-2.5">
                    {/* Combined Overlapping Number Pill & Circular Gold Icon Badge */}
                    <div className="relative z-10 flex shrink-0 items-center">
                      {/* Soft Cream Circle for Step Number (01, 02, 03, 04) */}
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24A]/25 bg-[#F8F3E6] pr-1.5 text-sm font-bold text-[#B3862C] shadow-sm">
                        {card.number}
                      </div>
                      {/* Overlapping Circular Light-Gold Icon Badge */}
                      <div className="-ml-3 flex h-13 w-13 items-center justify-center rounded-full border-2 border-[#FDFBF6] bg-gradient-to-br from-[#F7E9C8] to-[#E6C987] p-3 text-[#7A5416] shadow-md">
                        <StepIcon className="h-5 w-5 stroke-[1.85]" />
                      </div>
                    </div>

                    {/* Card Title Positioned Beside the Icon Badge */}
                    <h3 className="pb-0.5 font-serif text-[17px] font-bold leading-snug text-[#0B211C]">
                      {card.title}
                    </h3>
                  </div>

                  {/* Supporting Description Aligned Under Title */}
                  <p className="pl-[86px] text-xs leading-relaxed text-[#37443D]/90 sm:text-[13px]">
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