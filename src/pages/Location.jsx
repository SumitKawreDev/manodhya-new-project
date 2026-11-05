// src/pages/Location.jsx
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Home,
  MapPin,
  Calendar,
  Info,
  Building2,
  Map,
  ExternalLink,
  Copy,
  Check,
  Route,
  Landmark,
  MapPinned,
  Headset,
  CalendarCheck,
  ArrowRight,
  Users,
  Plus,
  Minus,
  Maximize2,
  RotateCcw,
} from 'lucide-react';

// 1. Update this filename if your grand entrance asset in src/assets/hero/ has a different name
import heroEntranceImg from '../assets/hero/manodhya-entrance-gate-new.png';

const LOCATION_COORDINATES = '21.8282948,80.1797096';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Manodhya+Residency/@21.8282948,80.1771347,17z/data=!3m1!4b1!4m6!3m5!1s0x3a2a59000466c067:0xa7e84ffacd625a1!8m2!3d21.8282948!4d80.1797096';
const GOOGLE_MAPS_EMBED_URL = `https://www.google.com/maps?q=${LOCATION_COORDINATES}&z=17&output=embed`;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${LOCATION_COORDINATES}`;

const LOCATION_ADDRESS_TEXT =
  `Manodhya Residency — Bhatera Road, Balaghat, Madhya Pradesh (${LOCATION_COORDINATES})`;

// Section 02: Location Highlights inside the Location Details Card
const LOCATION_HIGHLIGHTS = [
  {
    id: 'project-location',
    label: 'Project Location',
    value: 'Bhatera Road, Balaghat',
    icon: MapPinned,
  },
  {
    id: 'nearby-reference',
    label: 'Nearby Reference',
    value: 'Govind Palace Marriage Garden',
    icon: Building2,
  },
  {
    id: 'region',
    label: 'Region',
    value: 'Balaghat, Madhya Pradesh',
    icon: Map,
  },
  // {
  //   id: 'coordinates',
  //   label: 'Coordinates',
  //   value: LOCATION_COORDINATES,
  //   icon: MapPinned,
  // },
];

// Section 03: Three Surrounding Reference Cards (No unverified landmarks or travel times)
const SURROUNDING_CARDS = [
  {
    id: 'bhatera-road',
    title: 'Bhatera Road',
    description: 'The road location referenced for Manodhya Residency.',
    icon: Route,
  },
  {
    id: 'govind-palace',
    title: 'Govind Palace Marriage Garden',
    description:
      'A nearby reference point mentioned for identifying the project location.',
    icon: Landmark,
  },
  {
    id: 'balaghat-mp',
    title: 'Balaghat, Madhya Pradesh',
    description: 'The city and region where Manodhya Residency is located.',
    icon: MapPin,
  },
];

// Section 04: Three Horizontally Connected Journey Step Cards
const JOURNEY_STEPS = [
  {
    id: 'step-01',
    number: '01',
    title: 'Explore the Location',
    description:
      'View the project map and review the available location information.',
    icon: MapPinned,
  },
  {
    id: 'step-02',
    number: '02',
    title: 'Confirm Your Route',
    description:
      'Connect with our team to confirm the exact entrance, meeting point and latest directions.',
    icon: Headset,
  },
  {
    id: 'step-03',
    number: '03',
    title: 'Arrange Your Visit',
    description:
      'Choose Book a Site Visit to submit your visit request through the dedicated booking page.',
    icon: CalendarCheck,
  },
];

export default function Location() {
  const shouldReduceMotion = useReducedMotion();
  const mapSectionRef = useRef(null);
  const mapCardContainerRef = useRef(null);

  // Interactive states for the legacy hidden preview and copy feedback
  const [mapZoom, setMapZoom] = useState(1);
  const [copied, setCopied] = useState(false);

  // Smooth scroll to Section 02 (Map Section)
  const scrollToMapSection = () => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Copy provisional address details to clipboard
  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText(LOCATION_ADDRESS_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = LOCATION_ADDRESS_TEXT;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  // Toggle fullscreen on the legacy hidden preview container
  const handleToggleMapFullscreen = () => {
    if (!mapCardContainerRef.current) return;
    if (!document.fullscreenElement) {
      mapCardContainerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  // Simple Framer Motion animation presets
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4EA] text-[#37443D]">
      {/* =====================================================================
          SECTION 01 – LOCATION HERO
      ===================================================================== */}
      <section className="relative isolate min-h-[400px] w-full overflow-hidden border-b border-[#C9A24A]/25 bg-[#F8F4EA] lg:min-h-[450px]">
        {/* Full-bleed entrance image on desktop */}
        <div className="absolute inset-y-0 right-0 z-0 hidden w-[55%] lg:block">
          <img
            src={heroEntranceImg}
            alt="Manodhya Residency Grand Entrance"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F4EA] via-[#F8F4EA]/35 to-transparent"
          />
        </div>

        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Content Column */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative z-10 px-4 pt-28 pb-10 sm:px-8 sm:pt-32 sm:pb-12 lg:col-span-6 lg:pt-32 lg:pb-16 xl:pl-12"
            >
              {/* Breadcrumb: Home / Location */}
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
                <span className="font-semibold text-[#0B211C]">Location</span>
              </nav>

              {/* Eyebrow */}
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
                  LOCATION & CONNECTIVITY
                </span>
                <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[52px]">
                <span className="block">A Place to Find.</span>
                <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                  A Location to Discover.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15.5px]">
                Discover the location of Manodhya Residency in Balaghat, Madhya
                Pradesh. Explore its surrounding area, view the project location
                on the map and get familiar with the destination before planning
                your visit.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToMapSection}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-6 py-3 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
                >
                  <MapPin className="h-4 w-4 text-[#E6C56A]" />
                  <span>Explore the Location</span>
                </button>

                <Link
                  to="/contact#book-site-visit"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6]/90 px-6 py-3 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3E9D2]"
                >
                  <Calendar className="h-4 w-4 text-[#8A6621]" />
                  <span>Book a Site Visit</span>
                </Link>
              </div>

              {/* Supporting Note */}
              <div className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-[#37443D]/95">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6621]" />
                <span>
                  Connect with our team to confirm the exact site entrance and
                  visitor meeting point before travelling.
                </span>
              </div>
            </motion.div>

            {/* Responsive entrance image below the content on mobile and tablet */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75 }}
              className="relative h-[280px] sm:h-[360px] lg:hidden"
            >
              <img
                src={heroEntranceImg}
                alt="Manodhya Residency Grand Entrance"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F4EA] via-transparent to-transparent lg:hidden"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – EXPLORE THE PROJECT LOCATION (Map + Details Card)
      ===================================================================== */}
      <section
        ref={mapSectionRef}
        id="location-map"
        className="relative scroll-mt-24 border-b border-[#C9A24A]/20 bg-[#F8F4EA] py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          {/* Centered Section Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-2.5 flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
                FIND YOUR WAY
              </span>
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
              Find Manodhya on the Map.
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              Get a closer look at the location of Manodhya Residency. Use the
              map to understand the project&apos;s surroundings and locate the
              destination before your visit.
            </p>
          </motion.div>

          {/* Two-Column Map Composition */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
          >
            {/* LEFT: Live Google Map (7 of 12 columns on desktop) */}
            <div className="lg:col-span-7">
              <div
                ref={mapCardContainerRef}
                className="relative h-[340px] w-full overflow-hidden rounded-[22px] border-2 border-[#C9A24A]/45 bg-[#EEF2EA] p-2 shadow-[0_12px_34px_-8px_rgba(11,33,28,0.12)] sm:h-[400px] lg:h-full lg:min-h-[395px]"
              >
                <div className="hidden">
                  {/* Top-Left Pending Verification Badge */}
                  <div className="absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/60 bg-[#FDFBF6]/95 px-3 py-1 text-[11px] font-semibold text-[#0B211C] shadow-sm backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-[#C9A24A]" />
                    <span>
                      Schematic Location Preview (Exact Pin Pending Verification)
                    </span>
                  </div>

                  {/* Top-Right Fullscreen Button */}
                  <button
                    type="button"
                    onClick={handleToggleMapFullscreen}
                    aria-label="Toggle map fullscreen"
                    title="Toggle fullscreen"
                    className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-white text-[#0B211C] shadow-md transition-colors hover:bg-[#F8F4EA]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>

                  {/* Right-Side Zoom Controls (+ / - / Reset) */}
                  <div className="absolute bottom-12 right-3.5 z-20 flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-md">
                    <button
                      type="button"
                      onClick={() =>
                        setMapZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))
                      }
                      aria-label="Zoom in map"
                      className="flex h-9 w-9 items-center justify-center border-b border-black/10 text-[#0B211C] hover:bg-[#F8F4EA]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setMapZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))
                      }
                      aria-label="Zoom out map"
                      className="flex h-9 w-9 items-center justify-center border-b border-black/10 text-[#0B211C] hover:bg-[#F8F4EA]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapZoom(1)}
                      aria-label="Reset map zoom"
                      className="flex h-8 w-9 items-center justify-center text-[#0B211C] hover:bg-[#F8F4EA]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Interactive Scalable Schematic Map Canvas */}
                  <div
                    style={{
                      transform: `scale(${mapZoom})`,
                      transition: 'transform 0.3s ease-out',
                    }}
                    className="relative h-full w-full origin-center"
                  >
                    <svg
                      viewBox="0 0 800 460"
                      className="h-full w-full object-cover"
                      aria-label="Branded schematic map showing Bhatera Road, Govind Palace Marriage Garden, and Manodhya Residency reference area"
                    >
                      {/* Soft Map Base & Green Park Zones */}
                      <rect width="800" height="460" fill="#EEF2EC" />
                      <path
                        d="M0 160 Q140 180 220 310 L0 460 Z"
                        fill="#CBE8BA"
                        fillOpacity="0.65"
                      />
                      <path
                        d="M520 0 L800 0 L800 290 Q640 240 520 0 Z"
                        fill="#D4ECC4"
                        fillOpacity="0.65"
                      />
                      <path
                        d="M360 320 L680 350 L620 460 L310 460 Z"
                        fill="#D4ECC4"
                        fillOpacity="0.45"
                      />

                      {/* Subtle Urban Block Shapes */}
                      <g fill="#E2E6DF" stroke="#D5DBD1" strokeWidth="1">
                        <rect
                          x="110"
                          y="65"
                          width="90"
                          height="55"
                          rx="4"
                          transform="rotate(15 110 65)"
                        />
                        <rect
                          x="225"
                          y="80"
                          width="110"
                          height="60"
                          rx="4"
                          transform="rotate(15 225 80)"
                        />
                        <rect
                          x="160"
                          y="225"
                          width="85"
                          height="52"
                          rx="4"
                          transform="rotate(15 160 225)"
                        />
                        <rect
                          x="475"
                          y="95"
                          width="120"
                          height="68"
                          rx="6"
                          transform="rotate(12 475 95)"
                        />
                        <rect
                          x="615"
                          y="145"
                          width="95"
                          height="58"
                          rx="4"
                          transform="rotate(12 615 145)"
                        />
                      </g>

                      {/* Secondary Connecting Local Roads */}
                      <g
                        stroke="#FFFFFF"
                        strokeWidth="8"
                        strokeLinecap="round"
                        fill="none"
                      >
                        <path d="M90 420 L310 15" />
                        <path d="M440 450 L660 20" />
                        <path d="M50 110 L750 220" />
                        <path d="M180 350 L580 75" />
                      </g>

                      {/* Main Highlighted Corridor: Bhatera Road */}
                      <path
                        d="M40 70 L760 415"
                        stroke="#E5C158"
                        strokeWidth="16"
                        strokeLinecap="round"
                      />
                      <path
                        d="M40 70 L760 415"
                        stroke="#FCE592"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />

                      {/* Road Label: Bhatera Road */}
                      <g transform="translate(510, 303) rotate(25.5)">
                        <rect
                          x="-58"
                          y="-11"
                          width="116"
                          height="22"
                          rx="6"
                          fill="#FFFDF7"
                          fillOpacity="0.92"
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fill="#1F2924"
                          fontSize="13"
                          fontWeight="700"
                          fontFamily="sans-serif"
                        >
                          Bhatera Road
                        </text>
                      </g>
                    </svg>

                    {/* Nearby Landmark Pin: Govind Palace Marriage Garden */}
                    <div className="pointer-events-none absolute left-[28%] top-[50%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 sm:left-[33%]">
                      <div className="rounded-lg bg-white/95 px-2.5 py-1 text-right shadow-md">
                        <span className="block text-[11px] font-bold leading-tight text-[#1E293B] sm:text-xs">
                          Govind Palace
                        </span>
                        <span className="block text-[10px] font-semibold leading-tight text-[#475569] sm:text-[11px]">
                          Marriage Garden
                        </span>
                      </div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#6366F1] text-white shadow-md">
                        <Landmark className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    {/* Provisional Project Location Marker: Manodhya Residency */}
                    <div className="pointer-events-none absolute left-[52%] top-[36%] flex -translate-x-1/2 -translate-y-1/2 items-center">
                      {/* Red Location Pin */}
                      <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#DC2626] text-white shadow-lg">
                        <MapPin className="h-5 w-5 fill-current" />
                      </div>
                      {/* White Pill Label */}
                      <div className="-ml-2 rounded-xl border border-[#DC2626]/30 bg-white py-1.5 pl-4 pr-3.5 shadow-[0_8px_20px_rgba(0,0,0,0.18)]">
                        <span className="block text-xs font-extrabold leading-tight text-[#B91C1C] sm:text-sm">
                          Manodhya
                        </span>
                        <span className="block text-xs font-extrabold leading-tight text-[#B91C1C] sm:text-sm">
                          Residency
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Map Footer Strip */}
                  <div className="absolute bottom-2 left-3 right-3 z-20 flex items-center justify-between text-[10px] text-[#37443D]/85">
                    <span className="rounded bg-white/90 px-2 py-0.5 font-semibold text-[#0B211C] shadow-sm">
                      Balaghat • Schematic Reference Map
                    </span>
                    <span className="rounded bg-white/90 px-2 py-0.5 shadow-sm">
                      Provisional Layout • Pin Subject to Confirmation
                    </span>
                  </div>
                </div>
                <iframe
                  title="Manodhya Residency location on Google Maps"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-2 z-10 h-[calc(100%_-_1rem)] w-[calc(100%_-_1rem)] rounded-[16px] border-0"
                />
              </div>
            </div>

            {/* RIGHT: Manodhya Residency Location Details Card (5 of 12 columns on desktop) */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#C9A24A]/45 bg-[#FDFBF6] p-6 shadow-[0_12px_34px_-8px_rgba(11,33,28,0.1)] sm:p-7">
                <div>
                  {/* Card Title */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5E8C7] text-[#9A6F1A]">
                      <MapPin className="h-5 w-5 stroke-[2.2]" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#0B211C] sm:text-[26px]">
                      Manodhya Residency
                    </h3>
                  </div>

                  {/* Project Address */}
                  <div className="mt-3.5 flex items-start gap-3 border-b border-[#C9A24A]/25 pb-4 text-xs leading-relaxed text-[#37443D] sm:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6621]" />
                    <p>
                      Bhatera Road, Balaghat, Madhya Pradesh.
                    </p>
                  </div>

                  {/* Three Location Highlights */}
                  <div className="mt-4 space-y-3 border-b border-[#C9A24A]/25 pb-5">
                    {LOCATION_HIGHLIGHTS.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div
                          key={item.id}
                          className="flex items-start gap-3 text-xs sm:text-[13.5px]"
                        >
                          <ItemIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6621]" />
                          <p className="text-[#37443D]">
                            <strong className="font-bold text-[#0B211C]">
                              {item.label}
                            </strong>{' '}
                            – {item.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 space-y-3">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#073D2D] py-3 text-xs font-semibold text-white shadow-md transition-all hover:bg-[#0B211C] sm:text-sm"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#E6C56A]" />
                  </a>

                  {/* Secondary: Copy Location Details */}
                  <button
                    type="button"
                    onClick={handleCopyLocation}
                    className="flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6] py-3 text-xs font-semibold text-[#0B211C] transition-colors hover:bg-[#F3E9D2] sm:text-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#15803D]" />
                        <span className="text-[#15803D]">
                          Location Details Copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#8A6621]" />
                        <span>Copy Location Details</span>
                      </>
                    )}
                  </button>

                </div>
              </div>
            </div>
          </motion.div>

          {/* Centered Map Note Pill */}
          {/* <div className="mt-7 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/30 bg-[#E6EFE4] px-5 py-2 text-xs font-semibold italic text-[#0B211C] sm:text-[13.5px]">
              <Info className="h-4 w-4 shrink-0 text-[#073D2D]" />
              <span>
                Manodhya Residency: {LOCATION_COORDINATES}
              </span>
            </div>
          </div> */}
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – DISCOVER THE SURROUNDINGS (3 Reference Cards)
      ===================================================================== */}
      <section className="relative border-b border-[#C9A24A]/20 bg-[#F4F1E6] py-14 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-2.5 flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
                AROUND MANODHYA
              </span>
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
              Get to Know the Area.
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              Understanding the surrounding area is an important part of
              planning your visit. Explore the location references associated
              with Manodhya Residency and connect with our team for verified
              route information.
            </p>
          </motion.div>

          {/* Three Equal-Width Reference Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {SURROUNDING_CARDS.map((card) => {
              const CardIcon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  variants={fadeUp}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -7,
                          boxShadow: '0 18px 35px rgba(11, 33, 28, 0.10)',
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  tabIndex={0}
                  className="group flex items-start gap-4 rounded-[20px] border border-[#C9A24A]/40 bg-[#FDFBF6] p-5 shadow-[0_10px_28px_-8px_rgba(11,33,28,0.08)] transition-[border-color] duration-300 ease-out hover:border-[#B8892E] focus-visible:border-[#B8892E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F4EA] sm:p-6"
                >
                  {/* Soft Light-Green/Gold Icon Box */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E7EED8] text-[#0B211C] transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04] motion-reduce:transition-none">
                    <CardIcon className="h-7 w-7 stroke-[1.75]" />
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-bold leading-snug text-[#0B211C] sm:text-xl">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#37443D] sm:text-[13.5px]">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Supporting Verification Note */}
          <div className="mt-7 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24A]/30 bg-[#EAE6D7] px-5 py-2 text-xs font-semibold italic text-[#0B211C] sm:text-[13px]">
              <Info className="h-4 w-4 shrink-0 text-[#8A6621]" />
              <span>
                Exact distances, travel times and additional landmarks will be
                displayed only after verification.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – PLAN YOUR JOURNEY (3 Horizontally Connected Step Cards)
      ===================================================================== */}
      <section className="relative bg-[#F8F4EA] pt-14 md:pt-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-2.5 flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
                YOUR VISIT, MADE SIMPLE
              </span>
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
              A Simple Way to Plan Your Visit.
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              Planning to explore Manodhya Residency? Follow a few simple steps
              to understand the location and prepare for your visit.
            </p>
          </motion.div>

          {/* Three Connected Step Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8"
          >
            {JOURNEY_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  variants={fadeUp}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -7,
                          boxShadow: '0 18px 35px rgba(11, 33, 28, 0.10)',
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  tabIndex={0}
                  className="group relative flex flex-col items-center rounded-[22px] border border-[#C9A24A]/40 bg-[#FDFBF6] px-6 py-7 text-center shadow-[0_10px_28px_-8px_rgba(11,33,28,0.08)] transition-[border-color] duration-300 ease-out hover:border-[#B8892E] focus-visible:border-[#B8892E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F4EA]"
                >
                  {/* Circular Gold Number Badge (Top-Left) */}
                  <span className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#C89B3C] to-[#9A6F1A] text-xs font-bold text-white shadow-sm">
                    {step.number}
                  </span>

                  {/* Center Soft Green/Gold Icon Badge */}
                  <div className="mb-4 flex h-14 w-16 items-center justify-center rounded-2xl bg-[#E7EED8] text-[#073D2D] transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04] motion-reduce:transition-none">
                    <StepIcon className="h-7 w-7 stroke-[1.75]" />
                  </div>

                  {/* Step Title */}
                  <h3 className="font-serif text-lg font-bold text-[#0B211C] sm:text-xl">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-2 text-xs leading-relaxed text-[#37443D] sm:text-[13.5px]">
                    {step.description}
                  </p>

                  {/* Connecting Arrow Between Cards on Desktop */}
                  {index < JOURNEY_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-[#0B211C] md:block lg:-right-6"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}