import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import {
  Route,
  Leaf,
  LayoutGrid,
  Map,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

// 1. Update these 4 filenames to match the exact filenames in your src/assets/hero/ folder
import mainAerialImg from '../../assets/hero/aerial-overview.webp';
import wideRoadsImg from '../../assets/hero/wide-internal-roads.webp';
import greenSpacesImg from '../../assets/hero/landscaped-green-spaces.webp';
import plannedPlotsImg from '../../assets/hero/well-planned-plots.webp';

// Optional: If your project has a shared Container component, you can uncomment the import below
// and replace the outer max-w-[1500px] wrapper div with <Container>.
// import Container from './Container';

// Data for the 3 overlapping image cards
const HIGHLIGHT_CARDS = [
  {
    id: 'roads',
    title: 'Wide Internal Roads',
    image: wideRoadsImg,
    icon: Route,
  },
  {
    id: 'greens',
    title: 'Landscaped Green Spaces',
    image: greenSpacesImg,
    icon: Leaf,
  },
  {
    id: 'plots',
    title: 'Well-Planned Plots',
    image: plannedPlotsImg,
    icon: LayoutGrid,
  },
];

// Data for the bottom feature strip
const FEATURE_ITEMS = [
  {
    id: 'layout',
    title: 'Planned Layout',
    subtitle: 'Well-organized plotted development',
    icon: Map,
  },
  {
    id: 'surroundings',
    title: 'Green Surroundings',
    subtitle: 'A peaceful and refreshing environment',
    icon: Leaf,
  },
  {
    id: 'verified',
    title: 'Verified Information',
    subtitle: 'Connect with the project team',
    icon: ShieldCheck,
  },
];

export default function AboutIntroduction() {
  const shouldReduceMotion = useReducedMotion();

  // Simple, beginner-friendly animation helpers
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

  const staggerCards = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F4EA] py-16 md:py-24 lg:py-28 text-[#37443D]">
      {/* Subtle Radial Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(201,162,74,0.12),transparent_45%),radial-gradient(circle_at_85%_75%,rgba(24,53,44,0.06),transparent_50%)]"
      />

      {/* Decorative Left Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 400"
        fill="none"
        className="pointer-events-none absolute -left-8 bottom-12 hidden w-44 opacity-25 lg:block text-[#18352C]"
      >
        <path
          d="M20 380C50 280 80 180 140 60"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M55 280C25 260 15 230 35 210C60 225 70 255 55 280Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M78 220C110 210 130 185 115 160C90 170 75 195 78 220Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M95 165C65 145 55 115 75 95C100 110 110 140 95 165Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Decorative Top-Right Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 420"
        fill="none"
        className="pointer-events-none absolute -right-6 top-6 hidden w-48 opacity-25 lg:block text-[#18352C]"
      >
        <path
          d="M190 380C160 260 130 150 70 30"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M150 250C180 230 190 200 170 180C145 195 135 225 150 250Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M125 185C95 175 75 150 90 125C115 135 130 160 125 185Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M105 125C135 105 145 75 125 55C100 70 90 100 105 125Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-12 lg:px-12">
        {/* Top Two-Column Grid: Left Text (40%) + Right Image Composition (60%) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          
          {/* LEFT COLUMN: Editorial Content (5 of 12 columns on desktop ~ 41%) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5 lg:relative lg:-top-6 xl:-top-7"
          >
            {/* Eyebrow with Gold Line */}
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621] sm:text-sm">
                WELCOME TO MANODHYA RESIDENCY
              </span>
            </div>

            {/* Main Serif Heading */}
            <h2 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[56px]">
              A New Chapter
              <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                Begins Here.
              </span>
            </h2>

            {/* Subtle Decorative Accent Line Under Heading */}
            <div className="mt-4 mb-6 h-[2px] w-12 bg-[#C9A24A]/70" />

            {/* Primary Description Paragraph */}
            <p className="mb-5 text-base leading-relaxed text-[#37443D] sm:text-[17px]">
              <strong className="font-semibold text-[#0B211C]">
                Manodhya Residency
              </strong>
              , developed under{' '}
              <strong className="font-semibold text-[#0B211C]">
                Nema Group
              </strong>
              , is a residential plotted-colony project in{' '}
              <strong className="font-semibold text-[#0B211C]">
                Balaghat, Madhya Pradesh
              </strong>
              . The project experience is designed to help prospective buyers
              explore the colony layout, review available plot information and
              connect with the project team for verified details.
            </p>

            {/* Supporting Paragraph */}
            <p className="mb-8 text-base leading-relaxed text-[#37443D] sm:text-[17px]">
              From exploring the master plan to arranging a site visit, the
              website brings key project information into one clear and
              accessible experience. Plot-specific details and availability will
              be shown only when confirmed by the project team.
            </p>

            {/* Gold Gradient CTA Button */}
            <Link
              to="/about-project"
              className="group inline-flex items-center gap-3.5 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-7 py-3.5 text-base font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.6)]"
            >
              <LayoutGrid className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:scale-105" />
              <span>Discover the Project</span>
              <ArrowRight className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* RIGHT COLUMN: Aerial Image + 3 Overlapping Cards (7 of 12 columns ~ 59%) */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Thin Decorative Offset Gold Frames Behind Main Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 hidden h-full w-full rounded-[24px] border border-[#C9A24A]/60 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 left-4 right-8 hidden h-full rounded-[24px] border border-[#C9A24A]/40 sm:block"
              />

              {/* Main Aerial Overview Image */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-[22px] border-2 border-[#E6C56A]/60 bg-[#18352C] shadow-[0_20px_50px_rgba(11,33,28,0.18)]"
              >
                <ResponsiveImage
                  src={mainAerialImg}
                  alt="Manodhya Residency Aerial Project Overview"
                  className="h-[280px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[340px] lg:h-[390px] xl:h-[420px]"
                  loading="lazy"
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                {/* Subtle Bottom Vignette so Overlapping Cards Pop */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/45 via-transparent to-transparent" />
              </motion.div>

              {/* 3 Overlapping Highlight Cards */}
              <motion.div
                variants={staggerCards}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-20 mt-5 grid grid-cols-1 gap-4 sm:-mt-16 sm:grid-cols-3 sm:px-3 md:-mt-20 md:gap-5 md:px-5"
              >
                {HIGHLIGHT_CARDS.map((card) => {
                  const IconComponent = card.icon;
                  return (
                    <motion.div
                      key={card.id}
                      variants={fadeUp}
                      className="group relative overflow-hidden rounded-[18px] border-2 border-[#F8F4EA] bg-[#0B211C] shadow-[0_14px_30px_rgba(11,33,28,0.22)]"
                    >
                      {/* Card Image */}
                      <div className="aspect-[16/11] w-full overflow-hidden">
                        <ResponsiveImage
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                          sizes="(min-width: 640px) 33vw, 100vw"
                        />
                      </div>

                      {/* Dark Bottom Gradient Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/95 via-[#0B211C]/35 to-transparent" />

                      {/* Icon Badge + Label */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6C56A] bg-[#0B211C]/90 text-[#E6C56A] shadow-md">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold leading-snug text-white sm:text-[13px] xl:text-sm">
                          {card.title}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM FEATURE STRIP */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-12 rounded-[26px] border border-[#C9A24A]/45 bg-[#FDFBF6]/95 px-6 py-7 shadow-[0_15px_40px_-10px_rgba(11,33,28,0.08)] backdrop-blur-sm sm:px-10 sm:py-8 lg:mt-14"
        >
          <div className="grid grid-cols-1 divide-y divide-[#C9A24A]/25 md:grid-cols-3 md:divide-x md:divide-y-0">
            {FEATURE_ITEMS.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className={`flex items-center gap-4 py-4 first:pt-0 last:pb-0 md:py-1 ${
                    index === 0
                      ? 'md:pr-6 lg:pr-10'
                      : index === 1
                      ? 'md:px-6 lg:px-10'
                      : 'md:pl-6 lg:pl-10'
                  }`}
                >
                  {/* Circular Light-Gold Icon Badge */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/30 bg-gradient-to-br from-[#F5E7C6] to-[#EAD29C] text-[#7A5416] shadow-inner">
                    <FeatureIcon className="h-7 w-7 stroke-[1.75]" />
                  </div>

                  {/* Feature Title & Subtitle */}
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#0B211C] sm:text-xl">
                      {feature.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#37443D]/90 sm:text-[15px]">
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