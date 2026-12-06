import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import {
  MapPin,
  Navigation,
  ArrowRight,
  CarFront,
  Landmark,
  Cross,
  TrainFront,
  BusFront,
  Route,
} from 'lucide-react';

// 1. Update these 6 filenames to match the exact filenames in your src/assets/hero/ folder.
// IMPORTANT: Make sure `locationMapImg` points to the clean aerial map WITHOUT the "Towards Baihar" label.
import locationMapImg from '../../assets/hero/location-aerial-map-clean.webp';
import govindPalaceImg from '../../assets/hero/govind-palace-marriage-garden.webp';
import districtHospitalImg from '../../assets/hero/balaghat-district-hospital.webp';
import railwayStationImg from '../../assets/hero/balaghat-railway-station.webp';
import busStandImg from '../../assets/hero/balaghat-bus-stand.webp';
import nationalHighwayImg from '../../assets/hero/national-highway-nh543.webp';

// Optional: If your project has a shared Container component, uncomment below
// import Container from './Container';

// 2. CONFIGURE VERIFIED GOOGLE MAPS URL HERE:
// Paste the official verified Google Maps share link once confirmed by the project team.
// Leave empty ('') until verified so visitors are never sent to an unconfirmed map pin.
const APPROVED_GOOGLE_MAPS_URL = '';

// 3. Configurable Nearby Places & Connectivity Data Array
// NOTE: Replace `travelTime` with verified strings (e.g. '2 mins') ONLY after verification.
// Set `travelTime: null` if you want to hide the bottom-right pill completely until verified.
const NEARBY_PLACES = [
  {
    id: 'govind-palace',
    title: 'Govind Palace Marriage Garden',
    image: govindPalaceImg,
    icon: Landmark,
    travelTime: 'Travel time to be confirmed',
  },
  {
    id: 'district-hospital',
    title: 'Balaghat District Hospital',
    image: districtHospitalImg,
    icon: Cross,
    travelTime: 'Travel time to be confirmed',
  },
  {
    id: 'railway-station',
    title: 'Balaghat Railway Station',
    image: railwayStationImg,
    icon: TrainFront,
    travelTime: 'Travel time to be confirmed',
  },
  {
    id: 'bus-stand',
    title: 'Balaghat Bus Stand',
    image: busStandImg,
    icon: BusFront,
    travelTime: 'Travel time to be confirmed',
  },
  {
    id: 'national-highway',
    title: 'National Highway (NH 543)',
    image: nationalHighwayImg,
    icon: Route,
    travelTime: 'Travel time to be confirmed',
  },
];

export default function LocationConnectivity() {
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

  const staggerCards = {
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
    <section className="relative overflow-hidden bg-[#F8F4EA] py-5 md:py-0 lg:py-5 text-[#37443D]">
      {/* Subtle Warm Radial Gradient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_22%,rgba(201,162,74,0.12),transparent_45%),radial-gradient(circle_at_86%_75%,rgba(24,53,44,0.06),transparent_50%)]"
      />

      {/* Decorative Left Edge Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 420"
        fill="none"
        className="pointer-events-none absolute -left-8 top-16 hidden w-44 opacity-25 lg:block text-[#18352C]"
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
            className="lg:col-span-5"
          >
            {/* Eyebrow with Short Decorative Gold Line */}
            <div className="mb-4 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621] sm:text-sm">
                A LOCATION TO DISCOVER
              </span>
            </div>

            {/* Main Serif Heading (H2) */}
            <h2 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[54px]">
              <span className="block">Your Next Step</span>
              <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                Starts in Balaghat.
              </span>
            </h2>

            {/* Body Copy with Required Bold Emphasis */}
            <p className="mt-6 mb-6 text-base leading-relaxed text-[#37443D] sm:text-[17px]">
              <strong className="font-semibold text-[#0B211C]">
                Manodhya Residency
              </strong>{' '}
              is referenced at{' '}
              <strong className="font-semibold text-[#0B211C]">
                Bhatera Road
              </strong>
              , near{' '}
              <strong className="font-semibold text-[#0B211C]">
                Govind Palace Marriage Garden
              </strong>
              ,{' '}
              <strong className="font-semibold text-[#0B211C]">
                Balaghat, Madhya Pradesh
              </strong>
              . Confirm the exact address and map pin before publication so
              visitors can navigate to the correct location.
            </p>

            {/* Horizontal Cream Location Highlight Card */}
            <div className="mb-7 flex items-center gap-3.5 rounded-2xl border border-[#C9A24A]/50 bg-[#FDFBF6]/90 px-4 py-3.5 shadow-sm sm:px-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/35 bg-gradient-to-br from-[#F5E7C6] to-[#EAD29C] text-[#7A5416]">
                <MapPin className="h-5 w-5 stroke-[2]" />
              </div>
              <p className="text-sm font-bold tracking-tight text-[#0B211C] sm:text-[16px]">
                Bhatera Road{' '}
                <span className="mx-1 text-[#C9A24A]">•</span> Balaghat{' '}
                <span className="mx-1 text-[#C9A24A]">•</span> Madhya Pradesh
              </p>
            </div>

            {/* Primary CTA: Get Directions */}
            {APPROVED_GOOGLE_MAPS_URL ? (
              <a
                href={APPROVED_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3.5 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-8 py-3.5 text-base font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.6)] sm:w-auto"
              >
                <Navigation className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:scale-105" />
                <span>Get Directions</span>
                <ArrowRight className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            ) : (
              <Link
                to="/contact"
                title="Map link pending verification — connect with the project team for exact directions"
                className="group inline-flex w-full items-center justify-center gap-3.5 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-8 py-3.5 text-base font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.6)] sm:w-auto"
              >
                <Navigation className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:scale-105" />
                <span>Get Directions</span>
                <ArrowRight className="h-5 w-5 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </motion.div>

          {/* RIGHT COLUMN: Main Aerial Location Map Image (7 of 12 columns) */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full">
              {/* Double-Layer Decorative Gold Border Behind Image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-3 hidden h-full w-full rounded-[18px] border border-[#C9A24A]/65 sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 left-4 -right-2 -bottom-2 hidden rounded-[18px] border border-[#C9A24A]/40 sm:block"
              />

              {/* Main Aerial Map Image Container (14–18px rounded corners) */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="group relative overflow-hidden rounded-[16px] border-2 border-[#E6C56A]/75 bg-[#0B211C] shadow-[0_22px_55px_rgba(11,33,28,0.22)]"
              >
                <ResponsiveImage
                  src={locationMapImg}
                  alt="Aerial Location Map of Manodhya Residency at Bhatera Road, Balaghat"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Nearby Places & Connectivity Container */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative mt-12 rounded-[26px] border border-[#C9A24A]/40 bg-[#FDFBF6]/95 p-5 shadow-[0_15px_45px_-10px_rgba(11,33,28,0.1)] backdrop-blur-sm sm:p-7 lg:mt-14 lg:p-8"
        >
          {/* Container Header Row */}
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              {/* Circular Gold Car Icon */}
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/35 bg-gradient-to-br from-[#F5E7C6] to-[#EAD29C] p-3 text-[#7A5416] shadow-inner">
                <CarFront className="h-6 w-6 stroke-[1.75]" />
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[#0B211C] sm:text-2xl">
                  Nearby Places & Connectivity
                </h3>
                {/* <p className="mt-0.5 text-xs text-[#37443D]/90 sm:text-sm">
                  Key locations close to Manodhya Residency
                </p> */}
              </div>
            </div>

            {/* Subtle Decorative Gold Horizontal Line & Small Botanical Accent on Right */}
            <div
              aria-hidden="true"
              className="hidden items-center gap-3 md:flex"
            >
              <span className="h-[1px] w-28 bg-gradient-to-r from-transparent via-[#C9A24A]/60 to-[#C9A24A]" />
              <svg
                viewBox="0 0 60 32"
                fill="none"
                className="h-7 w-14 text-[#18352C]/65"
              >
                <path
                  d="M5 26C20 20 38 14 55 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M28 16C22 10 25 4 33 6C35 11 32 15 28 16Z"
                  fill="currentColor"
                  fillOpacity="0.5"
                />
                <path
                  d="M42 12C44 18 50 20 54 15C49 11 45 10 42 12Z"
                  fill="currentColor"
                  fillOpacity="0.5"
                />
              </svg>
            </div>
          </div>

          {/* Five Location Cards Grid (Single Row of 5 on Desktop) */}
          <motion.div
            variants={staggerCards}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          >
            {NEARBY_PLACES.map((place) => {
              const PlaceIcon = place.icon;
              return (
                <motion.div
                  key={place.id}
                  variants={fadeUp}
                  className="group flex flex-col overflow-hidden rounded-[18px] border border-[#C9A24A]/35 bg-[#FAF6EC] shadow-[0_8px_24px_-6px_rgba(11,33,28,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-6px_rgba(11,33,28,0.16)]"
                >
                  {/* Top Landscape Image Area */}
                  <div className="relative h-36 w-full overflow-hidden rounded-t-[17px] bg-[#18352C] xl:h-[130px]">
                    <ResponsiveImage
                      src={place.image}
                      alt={place.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      sizes="(min-width: 1280px) 20vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B211C]/35 via-transparent to-transparent" />
                  </div>

                  {/* Bottom Details Panel */}
                  <div className="relative flex flex-1 flex-col justify-between px-3.5 pb-3.5 pt-2.5">
                    {/* Overlapping Circular Gold Icon Badge + Title Row */}
                    <div className="-mt-1 flex items-end gap-2.5">
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#FAF6EC] bg-gradient-to-br from-[#F7E9C8] to-[#E6C987] text-[#7A5416] shadow-md">
                        <PlaceIcon className="h-5 w-5 stroke-[1.75]" />
                      </div>

                      <h4 className="pb-3 font-serif text-[15px] font-bold leading-snug text-[#0B211C]">
                        {place.title}
                      </h4>
                    </div>

                    {/* Optional Configurable Travel-Time Badge (Bottom-Right Corner) */}
                    {place.travelTime && (
                      <div className="mt-3 flex justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/35 bg-[#F2E5C6]/85 px-2.5 py-1 text-[11px] font-semibold text-[#0B211C]">
                          <CarFront className="h-3.5 w-3.5 text-[#8A6621]" />
                          {/* <span>{place.travelTime}</span> */}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}