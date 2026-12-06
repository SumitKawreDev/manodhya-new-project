import React, { useState, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Layers,
  Box,
  MapPin,
  Phone,
  Mail,
  Clock,
  User,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import ResponsiveImage from '../ui/ResponsiveImage';

const LOGO_CANDIDATES = [
  '/assets/optimized/manodhya-logo-8d6d879e.webp',
  '/manodhya-logo.png',
];
const LOGO_SRCSET = [
  '/assets/optimized/manodhya-logo-8d6d879e-320.webp 320w',
  '/assets/optimized/manodhya-logo-8d6d879e-480.webp 480w',
  '/assets/optimized/manodhya-logo-8d6d879e-768.webp 768w',
  '/assets/optimized/manodhya-logo-8d6d879e.webp 791w',
].join(', ');

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Plots', to: '/explore-plots' },
  { label: 'About Project', to: '/about-project' },
  { label: 'Amenities', to: '/amenities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
];

const EXPLORE_PLOTS_LINKS = [
  {
    id: 'master-plan',
    title: 'Master Plan',
    subtitle: 'View complete layout',
    to: '/explore-plots#master-plan',
    icon: Layers,
  },
  {
    id: '3d-plot-view',
    title: '3D Plot View',
    subtitle: 'Explore plots in 3D',
    to: '/explore-plots#3d-plot-view',
    icon: Box,
  },
  {
    id: 'plot-details',
    title: 'Plot Details',
    subtitle: 'Check sizes & pricing',
    to: '/explore-plots#plot-details',
    icon: MapPin,
  },
];

// Official verified email is only shown if explicitly configured in environment
const VERIFIED_EMAIL = import.meta.env.VITE_OFFICIAL_EMAIL || '';

const ADDRESS_TEXT =
  'Beside Sai Ashirwad Motors, Gondia–Balaghat Road, Rawanwadi, Gondia, Maharashtra.';
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS_TEXT
)}`;

export default function Footer() {
  const [logoIndex, setLogoIndex] = useState(0);
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [formError, setFormError] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  const currentLogoSrc = LOGO_CANDIDATES[logoIndex];

  // Smooth scroll helper for section anchors
  const handleSectionNavigation = useCallback(
    (e, targetUrl) => {
      const [targetPath, targetHash] = targetUrl.split('#');

      if (targetHash && location.pathname === targetPath) {
        e.preventDefault();
        const element = document.getElementById(targetHash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        window.history.pushState(null, '', targetUrl);
      } else if (targetHash) {
        e.preventDefault();
        navigate(targetUrl);
        setTimeout(() => {
          const element = document.getElementById(targetHash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
    },
    [location.pathname, navigate]
  );

  // Connect compact footer form to the existing Contact / Book a Site Visit section
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const trimmedName = visitorName.trim();
    const cleanedPhone = visitorPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setFormError('');
    const searchParams = new URLSearchParams({
      name: trimmedName,
      phone: cleanedPhone,
    }).toString();

    const targetUrl = `/contact?${searchParams}#book-site-visit`;
    navigate(targetUrl);

    setTimeout(() => {
      const element = document.getElementById('book-site-visit');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  };

  return (
    <footer
      aria-label="Site Footer"
      className="relative w-full overflow-hidden bg-[#F7F6F1] text-white select-none"
    >
      {/* 1. Decorative Top Landscape Strip (Mountains, Sunrise Glow, Greenery & Gold Wave) */}
      <div
        className="relative w-full h-24 sm:h-32 md:h-40 lg:h-44 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <defs>
            {/* Warm Sunrise/Sunset Sky Gradient */}
            <linearGradient id="skyGrad" x1="0" y1="0" x2="1440" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7F6F1" />
              <stop offset="45%" stopColor="#EFECE2" />
              <stop offset="78%" stopColor="#F7E5C2" />
              <stop offset="100%" stopColor="#F5D08A" />
            </linearGradient>

            {/* Sun Radial Glow */}
            <radialGradient id="sunGlow" cx="0.88" cy="0.48" r="0.22">
              <stop offset="0%" stopColor="#FFFDF5" stopOpacity="1" />
              <stop offset="35%" stopColor="#FDE396" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F7D388" stopOpacity="0" />
            </radialGradient>

            {/* Distant Mountain Gradient */}
            <linearGradient id="mountainFar" x1="0" y1="40" x2="0" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#CBD5CE" />
              <stop offset="100%" stopColor="#9FB2A7" />
            </linearGradient>

            {/* Mid-ground Mountain Gradient */}
            <linearGradient id="mountainMid" x1="0" y1="65" x2="0" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C9889" />
              <stop offset="100%" stopColor="#3B6251" />
            </linearGradient>

            {/* Metallic Gold Wave Border Gradient */}
            <linearGradient id="goldWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A67C2E" />
              <stop offset="25%" stopColor="#DFBA67" />
              <stop offset="55%" stopColor="#C9A24A" />
              <stop offset="85%" stopColor="#E7D5A0" />
              <stop offset="100%" stopColor="#B38938" />
            </linearGradient>
          </defs>

          {/* Sky Canvas */}
          <rect width="1440" height="220" fill="url(#skyGrad)" />

          {/* Warm Sun Glow on the Right Horizon */}
          <circle cx="1270" cy="105" r="190" fill="url(#sunGlow)" />
          <circle cx="1270" cy="105" r="26" fill="#FFFDF6" fillOpacity="0.95" />

          {/* Soft Distant Horizon Hills */}
          <path
            d="M0 140 Q140 82 290 120 T610 105 T940 78 T1240 112 L1440 90 L1440 220 L0 220 Z"
            fill="url(#mountainFar)"
            opacity="0.7"
          />

          {/* Mid-ground Layered Mountains & Valley Greenery */}
          <path
            d="M280 155 Q460 95 650 132 T1010 92 T1320 122 L1440 102 L1440 220 L280 220 Z"
            fill="url(#mountainMid)"
            opacity="0.65"
          />

          {/* Subtle Treeline Silhouettes in the Valley */}
          <g fill="#254C3B" opacity="0.65">
            <circle cx="780" cy="148" r="14" />
            <circle cx="802" cy="145" r="18" />
            <circle cx="828" cy="150" r="15" />
            <circle cx="855" cy="146" r="19" />
            <circle cx="885" cy="151" r="14" />
            <circle cx="1060" cy="144" r="16" />
            <circle cx="1088" cy="139" r="21" />
            <circle cx="1118" cy="146" r="17" />
            <circle cx="1148" cy="142" r="20" />
            <circle cx="1365" cy="96" r="32" />
            <circle cx="1405" cy="84" r="40" />
            <circle cx="1435" cy="95" r="34" />
          </g>

          {/* Flying Birds Silhouette near Sunrise */}
          <path
            d="M1185 52 Q1191 45 1197 51 Q1203 45 1209 52"
            stroke="#5C6458"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M1218 42 Q1223 36 1228 41 Q1233 36 1238 42"
            stroke="#5C6458"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M1245 56 Q1249 51 1253 55 Q1257 51 1261 56"
            stroke="#5C6458"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Primary Sweeping Dark-Green Footer Wave & Gold Top Border */}
          <path
            d="M0 124 C230 56, 470 72, 740 132 C1010 192, 1255 178, 1440 118 L1440 220 L0 220 Z"
            fill="#023427"
          />
          <path
            d="M0 124 C230 56, 470 72, 740 132 C1010 192, 1255 178, 1440 118"
            stroke="url(#goldWaveGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* 2. Main Dark-Green Footer Body */}
      <div className="relative bg-gradient-to-b from-[#023427] via-[#01291E] to-[#011F17] pt-4 pb-8">
        {/* Subtle Gold Botanical Line Art (Bottom-Left) */}
        <svg
          className="pointer-events-none absolute left-0 bottom-12 w-36 sm:w-48 h-auto opacity-[0.14] text-[#D9AD4F]"
          viewBox="0 0 200 260"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 260 C30 190, 55 120, 95 45"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M42 185 C20 165, 18 140, 46 132 C62 150, 58 172, 42 185 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M62 135 C88 122, 98 100, 74 86 C56 98, 52 118, 62 135 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M78 90 C56 72, 58 48, 84 40 C98 56, 94 76, 78 90 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        {/* Subtle Gold Architectural Villa Line Art (Bottom-Right) */}
        <svg
          className="pointer-events-none absolute right-0 bottom-0 w-64 sm:w-80 lg:w-96 h-auto opacity-[0.18] text-[#D9AD4F]"
          viewBox="0 0 420 180"
          fill="none"
          aria-hidden="true"
        >
          {/* Rolling Lawn Curves */}
          <path
            d="M20 178 Q180 135 420 158"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M90 178 Q250 148 420 170"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Architectural Residence Lines */}
          <path
            d="M240 152 L240 88 L305 64 L305 152"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M305 78 L368 56 L398 76 L398 156"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="256"
            y="98"
            width="18"
            height="28"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="280"
            y="98"
            width="16"
            height="28"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="322"
            y="84"
            width="24"
            height="34"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="356"
            y="84"
            width="24"
            height="34"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Cypress / Landscape Trees */}
          <path
            d="M210 154 C202 128, 206 104, 210 92 C214 104, 218 128, 210 154 Z"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M188 158 C182 138, 185 118, 188 108 C191 118, 194 138, 188 158 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        {/* 5-Column Responsive Container */}
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-12 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-7 pb-12">
            {/* COLUMN 1: Brand Logo, Description & Social Links */}
            <div className="lg:col-span-3 flex flex-col items-start">
              <Link
                to="/"
                aria-label="Manodhya Residency — Home"
                className="inline-block mb-5 rounded-xl bg-white/95 px-4 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9AD4F]"
                onClick={(event) => {
                  if (location.pathname === '/') {
                    event.preventDefault();
                    document.getElementById('home-hero')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }
                }}
              >
                <ResponsiveImage
                  src={currentLogoSrc || '/assets/optimized/manodhya-logo-8d6d879e.webp'}
                  alt="Manodhya Residency"
                  className="h-14 sm:h-16 w-auto object-contain"
                  width={791}
                  height={315}
                  srcSet={logoIndex === 0 ? LOGO_SRCSET : undefined}
                  onError={() => {
                    if (logoIndex < LOGO_CANDIDATES.length - 1) {
                      setLogoIndex((prev) => prev + 1);
                    }
                  }}
                />
              </Link>

              <p className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[#D7E4DD] font-sans max-w-sm select-text">
                Manodhya Residency is a thoughtfully planned residential
                plotting project offering a perfect blend of modern living,
                natural surroundings, and long-term value.
              </p>

              {/* Circular Social Icons */}
              <div className="mt-6 flex items-center gap-3.5">
                {/* Facebook */}
                <Link
                  to="/contact"
                  aria-label="Connect with Manodhya Residency on Facebook"
                  className="w-10 h-10 rounded-full border border-[#D9AD4F]/45 bg-[#04382A]/70 flex items-center justify-center text-white hover:border-[#D9AD4F] hover:bg-[#D9AD4F]/20 hover:text-[#F3D486] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </Link>

                {/* Instagram */}
                <Link
                  to="/contact"
                  aria-label="Connect with Manodhya Residency on Instagram"
                  className="w-10 h-10 rounded-full border border-[#D9AD4F]/45 bg-[#04382A]/70 flex items-center justify-center text-white hover:border-[#D9AD4F] hover:bg-[#D9AD4F]/20 hover:text-[#F3D486] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg
                    className="w-4 h-4 stroke-current"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </Link>

                {/* YouTube */}
                <Link
                  to="/contact"
                  aria-label="Watch Manodhya Residency on YouTube"
                  className="w-10 h-10 rounded-full border border-[#D9AD4F]/45 bg-[#04382A]/70 flex items-center justify-center text-white hover:border-[#D9AD4F] hover:bg-[#D9AD4F]/20 hover:text-[#F3D486] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3-5.2 3Z" />
                  </svg>
                </Link>

                {/* WhatsApp (Connected to official verified phone 7776000664) */}
                <a
                  href="https://wa.me/917776000664"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Manodhya Residency on WhatsApp"
                  className="w-10 h-10 rounded-full border border-[#D9AD4F]/45 bg-[#04382A]/70 flex items-center justify-center text-white hover:border-[#D9AD4F] hover:bg-[#D9AD4F]/20 hover:text-[#F3D486] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.03 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34c1.47.8 3.16 1.23 4.91 1.23 5.52 0 10-4.48 10-10s-4.48-9.89-10-9.89Zm5.83 14.12c-.24.68-1.4 1.3-1.95 1.39-.51.08-1.16.12-1.87-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.35.07.12.07.72-.17 1.4Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* COLUMN 2: Quick Links */}
            <div className="lg:col-span-2">
              <div className="mb-5">
                <h2 className="font-sans text-[18px] font-bold text-white tracking-wide">
                  Quick Links
                </h2>
                <span
                  className="mt-2 block w-9 h-[2.5px] rounded-full bg-[#D9AD4F]"
                  aria-hidden="true"
                />
              </div>

              <ul className="space-y-2.5 m-0 p-0 list-none">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-2 text-[14.5px] text-[#DCE7E1] hover:text-[#F3D486] transition-all duration-200"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#D9AD4F] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3: Explore Plots */}
            <div className="lg:col-span-2">
              <div className="mb-5">
                <h2 className="font-sans text-[18px] font-bold text-white tracking-wide">
                  Explore Plots
                </h2>
                <span
                  className="mt-2 block w-9 h-[2.5px] rounded-full bg-[#D9AD4F]"
                  aria-hidden="true"
                />
              </div>

              <ul className="space-y-4 m-0 p-0 list-none">
                {EXPLORE_PLOTS_LINKS.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        onClick={(e) => handleSectionNavigation(e, item.to)}
                        className="group flex items-start gap-3.5 rounded-lg py-0.5 transition-all duration-200"
                      >
                        <div className="mt-0.5 text-[#D9AD4F] group-hover:text-[#F3D486] group-hover:scale-110 transition-all duration-200 shrink-0">
                          <IconComponent
                            className="w-6 h-6 stroke-[1.75]"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <div className="text-[15px] font-semibold text-white group-hover:text-[#F3D486] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-[12.5px] text-[#A8BEB4] mt-0.5 leading-snug">
                            {item.subtitle}
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* COLUMN 4: Contact Us */}
            <div className="lg:col-span-2">
              <div className="mb-5">
                <h2 className="font-sans text-[18px] font-bold text-white tracking-wide">
                  Contact Us
                </h2>
                <span
                  className="mt-2 block w-9 h-[2.5px] rounded-full bg-[#D9AD4F]"
                  aria-hidden="true"
                />
              </div>

              <ul className="space-y-4 m-0 p-0 list-none select-text">
                {/* Address */}
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#D9AD4F] shrink-0 mt-0.5 stroke-[1.8]"
                    aria-hidden="true"
                  />
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] leading-[1.6] text-[#DCE7E1] hover:text-[#F3D486] transition-colors"
                  >
                    {ADDRESS_TEXT}
                  </a>
                </li>

                {/* Phone */}
                <li className="flex items-center gap-3">
                  <Phone
                    className="w-5 h-5 text-[#D9AD4F] shrink-0 stroke-[1.8]"
                    aria-hidden="true"
                  />
                  <a
                    href="tel:7776000664"
                    className="text-[14.5px] font-medium text-[#DCE7E1] hover:text-[#F3D486] transition-colors"
                  >
                    7776000664
                  </a>
                </li>

                {/* Verified Official Email (Rendered only if verified email exists) */}
                {VERIFIED_EMAIL && (
                  <li className="flex items-center gap-3">
                    <Mail
                      className="w-5 h-5 text-[#D9AD4F] shrink-0 stroke-[1.8]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${VERIFIED_EMAIL}`}
                      className="text-[14px] text-[#DCE7E1] hover:text-[#F3D486] transition-colors break-all"
                    >
                      {VERIFIED_EMAIL}
                    </a>
                  </li>
                )}

                {/* Office Hours */}
                <li className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#D9AD4F] shrink-0 mt-0.5 stroke-[1.8]"
                    aria-hidden="true"
                  />
                  <div className="text-[13.5px] leading-[1.6] text-[#DCE7E1]">
                    <div>Mon – Sat : 9:00 AM – 6:00 PM</div>
                    <div>Sunday : By Appointment</div>
                  </div>
                </li>
              </ul>
            </div>

            {/* COLUMN 5: Book a Site Visit Compact Form */}
            <div className="lg:col-span-3">
              <div className="mb-4">
                <h2 className="font-sans text-[18px] font-bold text-white tracking-wide">
                  Disclaimer 
                </h2>
                <span
                  className="mt-2 block w-9 h-[2.5px] rounded-full bg-[#D9AD4F]"
                  aria-hidden="true"
                />
              </div>

              <p className="text-[13.5px] leading-[1.6] text-[#D7E4DD] mb-4">
                Project information on this website is provided for general information and is subject to verification and change. Plot dimensions, availability, amenities, approvals and other project details should be confirmed with the authorized project team before making a decision. Images identified as illustrative or CGI are visual representations and may not depict current site conditions.
              </p>
            </div>
          </div>

          {/* 3. Thin Gold Divider & Bottom Copyright Bar */}
          <div className="border-t border-[#D9AD4F]/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13.5px] text-[#DCE7E1]">
            <p className="text-center sm:text-left select-text">
              © 2026 Manodhya Residency. All Rights Reserved.
            </p>

            <nav
              aria-label="Legal and Policy Links"
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
            >
              <Link
                to="/contact#privacy-policy"
                onClick={(e) =>
                  handleSectionNavigation(e, '/contact#privacy-policy')
                }
                className="hover:text-[#F3D486] transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-[#D9AD4F]/50" aria-hidden="true">
                |
              </span>
              <Link
                to="/contact#terms-conditions"
                onClick={(e) =>
                  handleSectionNavigation(e, '/contact#terms-conditions')
                }
                className="hover:text-[#F3D486] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              {/* <span className="text-[#D9AD4F]/50" aria-hidden="true">
                |
              </span>
              <Link
                to="/contact#disclaimer"
                onClick={(e) =>
                  handleSectionNavigation(e, '/contact#disclaimer')
                }
                className="hover:text-[#F3D486] transition-colors"
              >
                Disclaimer
              </Link> */}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}