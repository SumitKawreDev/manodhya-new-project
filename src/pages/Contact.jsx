// src/pages/Contact.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import {
  Home,
  Headset,
  CalendarCheck,
  Layers,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  User,
  LayoutGrid,
  MessageCircle,
  Send,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

// 1. Update this filename if your entrance asset in src/assets/hero/ has a different name
import entranceVisualImg from '../assets/about/manodhya-entrance-gate.webp';

// ============================================================================
// CONTACT & API CONFIGURATION
// Uses project environment variables if configured, falling back to the
// approved reference contact details shown in the design.
// ============================================================================
const CONTACT_CONFIG = {
  phoneDisplay: import.meta.env.VITE_CONTACT_PHONE || '+91 98765 43210',
  phoneHref: (import.meta.env.VITE_CONTACT_PHONE_RAW || '+919876543210').replace(/[^\d+]/g, ''),
  email: import.meta.env.VITE_CONTACT_EMAIL || 'info@manodhyaresidency.com',
  location: 'Bhatera Road, Balaghat, Madhya Pradesh',
  googleMapsUrl:
    'https://www.google.com/maps/place/Manodhya+Residency/@21.8282948,80.1771347,17z/',
  enquiryApiUrl: import.meta.env.VITE_ENQUIRY_API_URL || '',
};

// Three Quick Support Highlights
const SUPPORT_HIGHLIGHTS = [
  {
    id: 'quick-response',
    title: 'Quick Response',
    subtitle: "We'll get back to you soon.",
    icon: Headset,
  },
  {
    id: 'site-visit-support',
    title: 'Site Visit Support',
    subtitle: 'Plan your visit with ease.',
    icon: CalendarCheck,
  },
  {
    id: 'project-information',
    title: 'Project Information',
    subtitle: 'Get verified project details.',
    icon: Layers,
  },
];

// Enquiry Dropdown Options
const ENQUIRY_OPTIONS = [
  'General Enquiry',
  'Plot Availability',
  'Plot Details',
  'Pricing Information',
  'Site Visit',
  'Other',
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const formCardRef = useRef(null);

  // Form field state
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    enquiryFor: '',
    message: '',
  });

  // Validation & submission state
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'unconfigured' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('');

  // Pre-select "Site Visit" if user navigated via /contact#book-site-visit
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#book-site-visit') {
        setFormData((prev) => ({
          ...prev,
          enquiryFor: prev.enquiryFor || 'Site Visit',
        }));
        setTimeout(() => {
          formCardRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }, 120);
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  // Handle input changes and clear field-level validation error
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    // Validate Indian mobile numbers (accepts optional +91 / 0 prefix and 10 digits starting 6-9)
    const cleanedPhone = formData.mobileNumber.replace(/[\s()-]/g, '');
    const indianMobileRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
    if (!cleanedPhone) {
      newErrors.mobileNumber = 'Please enter your mobile number.';
    } else if (!indianMobileRegex.test(cleanedPhone)) {
      newErrors.mobileNumber =
        'Please enter a valid 10-digit Indian mobile number.';
    }

    // Validate email only if entered (optional field)
    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!formData.enquiryFor) {
      newErrors.enquiryFor = 'Please select an enquiry topic.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const payload = {
      fullName: formData.fullName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      email: formData.email.trim() || undefined,
      enquiryFor: formData.enquiryFor,
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      // Connect to live backend API if configured in environment variables
      if (CONTACT_CONFIG.enquiryApiUrl) {
        const response = await fetch(CONTACT_CONFIG.enquiryApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Server responded with an error.');
        }

        setSubmitStatus('success');
        setStatusMessage(
          'Thank you! Your enquiry has been submitted to the Manodhya Residency team.'
        );
        setFormData({
          fullName: '',
          mobileNumber: '',
          email: '',
          enquiryFor: '',
          message: '',
        });
      } else {
        // Honest state when backend API URL is not yet configured (does not fake a backend save)
        await new Promise((resolve) => setTimeout(resolve, 400));
        setSubmitStatus('unconfigured');
        setStatusMessage(
          'Form validated. Live backend API endpoint (VITE_ENQUIRY_API_URL) is not connected yet — please use the direct email or phone link below to send your enquiry immediately.'
        );
      }
    } catch {
      setSubmitStatus('error');
      setStatusMessage(
        'Unable to reach the server right now. Please call or email us directly using the contact details on the left.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Framer Motion variants
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const staggerRow = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8F4EA] pt-28 text-[#37443D] sm:pt-32 md:pt-32">
      {/* =====================================================================
          DECORATIVE BACKGROUND ELEMENTS (Top Foliage, Gold Waves, Bottom Ribbon)
      ===================================================================== */}
      {/* Top-Left Sunlit Foliage Leaves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute -left-6 -top-4 z-0 w-44 opacity-85 sm:w-56"
      >
        <path
          d="M-10 15 C45 45, 95 75, 155 40"
          stroke="#4F7928"
          strokeWidth="2"
        />
        <path
          d="M28 28 C48 8, 80 18, 70 46 C46 46, 32 36, 28 28 Z"
          fill="#6E9E3A"
          fillOpacity="0.7"
        />
        <path
          d="M75 40 C100 20, 128 34, 114 60 C90 56, 80 46, 75 40 Z"
          fill="#89B952"
          fillOpacity="0.65"
        />
        <path
          d="M12 68 C38 52, 66 70, 48 98 C26 92, 18 80, 12 68 Z"
          fill="#5B8B2E"
          fillOpacity="0.6"
        />
        <path
          d="M-4 115 C22 100, 48 118, 30 148 C10 140, 2 126, -4 115 Z"
          fill="#76A844"
          fillOpacity="0.5"
        />
      </svg>

      {/* Top-Right Soft Foliage Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute -right-8 -top-4 z-0 hidden w-48 opacity-75 lg:block"
      >
        <path
          d="M230 15 C180 45, 140 75, 95 45"
          stroke="#4F7928"
          strokeWidth="2"
        />
        <path
          d="M185 30 C165 10, 135 22, 145 50 C170 50, 180 38, 185 30 Z"
          fill="#76A844"
          fillOpacity="0.6"
        />
        <path
          d="M205 75 C180 60, 155 78, 170 105 C192 98, 200 86, 205 75 Z"
          fill="#89B952"
          fillOpacity="0.55"
        />
      </svg>

      {/* Subtle Wavy Gold Contour Lines in Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-24 z-0 h-72 w-full opacity-25"
      >
        <path
          d="M-40 220 C180 120, 340 260, 560 210 C820 150, 1120 240, 1480 80"
          stroke="#C9A24A"
          strokeWidth="1.2"
        />
        <path
          d="M-40 245 C180 145, 340 285, 560 235 C820 175, 1120 265, 1480 105"
          stroke="#C9A24A"
          strokeWidth="1"
        />
        <path
          d="M-40 270 C180 170, 340 310, 560 260 C820 200, 1120 290, 1480 130"
          stroke="#C9A24A"
          strokeWidth="0.8"
        />
      </svg>

      {/* Lower-Left Blended Entrance Architectural Visual (Desktop & Tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 hidden w-[44%] max-w-[620px] lg:block"
      >
        <div className="relative h-[430px] w-full overflow-hidden">
          <ResponsiveImage
            src={entranceVisualImg}
            alt=""
            className="h-full w-full object-cover object-left-bottom opacity-95"
            sizes="(min-width: 1024px) 44vw, 100vw"
          />
          {/* Smooth Top, Right, and Bottom Cream Gradient Blends */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EA] via-transparent to-[#F8F4EA]" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F8F4EA]/35 to-[#F8F4EA]" />
        </div>
      </div>

      {/* Bottom Decorative Sweeping Gold Ribbon Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 90"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-12 w-full sm:h-16"
      >
        <path
          d="M0 90 L1440 90 L1440 20 C1120 85, 680 5, 220 75 C120 88, 50 90, 0 90 Z"
          fill="#E5D5B5"
          fillOpacity="0.55"
        />
        <path
          d="M180 90 C620 15, 1080 85, 1440 18"
          stroke="#C9A24A"
          strokeWidth="3"
        />
        <path
          d="M240 90 C660 28, 1100 92, 1440 30"
          stroke="#8A6621"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
      </svg>

      {/* =====================================================================
          MAIN PAGE CONTENT CONTAINER
      ===================================================================== */}
      <div className="relative z-20 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#37443D] sm:text-sm"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#0B211C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24A]"
          >
            <Home className="h-3.5 w-3.5 text-[#8A6621]" />
            <span>Home</span>
          </Link>
          <span className="text-[#C9A24A]">/</span>
          <span aria-current="page" className="font-semibold text-[#0B211C]">
            Contact
          </span>
        </nav>

        {/* 1. CENTERED CONTACT INTRODUCTION */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-2xl text-center"
        >
          {/* Eyebrow: CONTACT US */}
          {/* <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-12 bg-[#B68933] sm:w-16" />
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#7A5416] sm:text-sm">
              CONTACT US
            </span>
            <span className="h-[1.5px] w-12 bg-[#B68933] sm:w-16" />
          </div> */}

          {/* Main Heading: Get in Touch */}
          <h1 className="font-serif text-4xl font-bold tracking-tight text-[#0B211C] sm:text-5xl lg:text-[58px] lg:leading-[1.1]">
            Get in{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#9A6B1C] via-[#C99733] to-[#A67620] bg-clip-text text-transparent">
                Touch
              </span>
              {/* Subtle Curved Gold Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                fill="none"
                className="pointer-events-none absolute -bottom-2 left-0 w-full text-[#C9A24A]"
              >
                <path
                  d="M4 11 Q90 2 176 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 text-sm leading-relaxed text-[#2A3730] sm:text-base">
            Have a question, need more information, or want to plan a site
            visit?
            <span className="sm:block">
              Our team at Manodhya Residency is just a message away.
            </span>
          </p>
        </motion.div>

        {/* =====================================================================
            2. MAIN TWO-COLUMN LAYOUT (LEFT: Highlights + Contact Info | RIGHT: Enquiry Form)
        ===================================================================== */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN (7 of 12 columns on desktop) */}
          <div className="lg:col-span-7">
            {/* Three Horizontally Aligned Quick Support Highlights */}
            <motion.div
              variants={staggerRow}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-4 rounded-2xl border border-[#C9A24A]/25 bg-[#FDFBF6]/75 p-4 shadow-sm backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-[#C9A24A]/30 sm:gap-0 sm:bg-transparent sm:border-0 sm:p-0 sm:shadow-none"
            >
              {SUPPORT_HIGHLIGHTS.map((item, index) => {
                const HighlightIcon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    variants={fadeUp}
                    className={`flex items-center gap-3 ${
                      index === 0
                        ? 'sm:pr-4'
                        : index === 1
                        ? 'sm:px-4'
                        : 'sm:pl-4'
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4ECD6] text-[#073D2D] shadow-sm">
                      <HighlightIcon className="h-5 w-5 stroke-[1.85]" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-serif text-sm font-bold text-[#0B211C] sm:text-[15px]">
                        {item.title}
                      </h2>
                      <p className="text-[11.5px] leading-snug text-[#37443D] sm:text-xs">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Contact Information Block (Positioned on the right half of the left column on desktop so the entrance image sits on the lower-left, matching the reference screenshot) */}
            <div className="mt-8 grid grid-cols-1 items-end gap-6 sm:mt-10 lg:grid-cols-12">
              {/* Spacer on desktop for the lower-left blended entrance image */}
              <div className="hidden lg:col-span-5 lg:block" />

              {/* Contact Information Details */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative lg:col-span-7 lg:border-r lg:border-[#C9A24A]/30 lg:pr-6"
              >
                <h2 className="font-serif text-2xl font-bold text-[#0B211C] sm:text-3xl">
                  Contact Information
                </h2>
                {/* Short Curved Gold Decorative Underline */}
                <div className="mt-1.5 mb-6 h-1 w-14 rounded-full bg-gradient-to-r from-[#8A6218] to-[#C9A24A]" />

                <div className="space-y-5">
                  {/* Call Us */}
                  
                  {/* Call Us + Direct Call Button */}
                  <div className="group flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#073D2D] text-[#E6C56A] shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Phone className="h-5 w-5 stroke-[1.85]" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-[#37443D]">
                        Call Us
                      </span>

                      {/* Clickable Phone Number */}
                      <a
                        href={`tel:${CONTACT_CONFIG.phoneHref}`}
                        className="mt-0.5 block text-lg font-bold text-[#0B211C] transition-colors hover:text-[#8A6621] sm:text-xl"
                      >
                        {CONTACT_CONFIG.phoneDisplay}
                      </a>

                      {/* Direct Call Button */}
                      <a
                        href={`tel:${CONTACT_CONFIG.phoneHref}`}
                        aria-label={`Call Manodhya Residency at ${CONTACT_CONFIG.phoneDisplay}`}
                        className="mt-3 inline-flex items-center justify-center gap-3 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#063322] via-[#08422C] to-[#063322] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(7,61,45,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] focus-visible:ring-offset-2"
                      >
                        <Phone className="h-4 w-4 text-[#E6C56A]" />
                        <span>Call Now</span>
                        <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
                      </a>

                      <p className="mt-2 text-xs font-medium text-[#49705B]">
                        Tap to call our team
                      </p>
                    </div>
                  </div>
                  {/* Email Us */}
                  <div className="group flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#073D2D] text-[#E6C56A] shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Mail className="h-5 w-5 stroke-[1.85]" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-[#37443D]">
                        Email Us
                      </span>
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="mt-0.5 block break-all text-sm font-bold text-[#0B211C] transition-colors hover:text-[#8A6621] sm:text-[15.5px]"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  {/* Project Location */}
                  <div className="group flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#073D2D] text-[#E6C56A] shadow-md transition-transform duration-300 group-hover:scale-105">
                      <MapPin className="h-5 w-5 stroke-[1.85]" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-[#37443D]">
                        Project Location
                      </span>
                      <p className="mt-0.5 text-sm font-bold leading-snug text-[#0B211C] sm:text-[15.5px]">
                        Bhatera Road, Balaghat,
                        <span className="block">Madhya Pradesh</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Outlined "View on Map ->" Button */}
                <div className="mt-7">
                  <a
                    href={CONTACT_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full border border-[#B68933] bg-[#FAF5E8] px-6 py-3 text-sm font-bold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#073D2D] hover:bg-[#F3E8CE]"
                  >
                    <MapPin className="h-4 w-4 text-[#8A6621]" />
                    <span>View on Map</span>
                    <ArrowRight className="h-4 w-4 text-[#8A6621] transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Mobile/Tablet Blended Entrance Visual (Shown neatly below Contact Information on <1024px) */}
            <div className="relative mt-8 h-52 w-full overflow-hidden rounded-2xl border border-[#C9A24A]/35 lg:hidden">
              <ResponsiveImage
                src={entranceVisualImg}
                alt="Manodhya Residency Entrance"
                className="h-full w-full object-cover"
                sizes="100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F4EA]/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* RIGHT COLUMN – SEND US AN ENQUIRY FORM CARD (5 of 12 columns on desktop) */}
          <motion.div
            id="book-site-visit"
            ref={formCardRef}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="scroll-mt-28 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[26px] border border-[#C9A24A]/45 bg-[#FDFBF6] shadow-[0_20px_50px_-12px_rgba(11,33,28,0.18)]">
              {/* Deep Forest-Green Form Header with Gold Corner Ribbon */}
              <div className="relative overflow-hidden bg-gradient-to-r from-[#062C1E] via-[#073B29] to-[#062C1E] px-6 py-6 text-white sm:px-7">
                {/* Decorative Gold Top-Right Corner Ribbon */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  fill="none"
                  className="pointer-events-none absolute right-0 top-0 h-24 w-24"
                >
                  <path
                    d="M35 0 C75 15, 105 45, 120 85 L120 0 Z"
                    fill="url(#formCornerGold)"
                  />
                  <path
                    d="M20 0 C65 20, 100 55, 120 100"
                    stroke="#E6C56A"
                    strokeWidth="2"
                  />
                  <defs>
                    <linearGradient
                      id="formCornerGold"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#E6C56A" />
                      <stop offset="50%" stopColor="#C9A24A" />
                      <stop offset="100%" stopColor="#8A6218" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="relative z-10 flex items-center gap-4">
                  {/* Gold Envelope Icon Box */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E6C56A]/40 bg-[#0B211C]/50 text-[#E6C56A]">
                    <Mail className="h-6 w-6 stroke-[1.75]" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-[26px]">
                      Send Us an Enquiry
                    </h2>
                    <p className="mt-0.5 text-xs text-[#F8F4EA]/90 sm:text-[13px]">
                      Fill in your details and our team will get back to you
                      shortly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 p-6 sm:p-7"
              >
                {/* Row 1: Full Name (Required) + Mobile Number (Required) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="contact-fullName" className="sr-only">
                      Full Name (Required)
                    </label>
                    <div className="relative flex items-center">
                      <User className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#9A6F1A]" />
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className={`w-full rounded-xl border bg-[#FAF7F0] py-3 pl-10 pr-3.5 text-xs font-medium text-[#0B211C] placeholder-[#0B211C]/75 transition-colors focus:bg-white focus:outline-none sm:text-sm ${
                          errors.fullName
                            ? 'border-[#C93B3B]'
                            : 'border-[#C9A24A]/45 focus:border-[#073D2D]'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-[11px] font-medium text-[#C93B3B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="contact-mobileNumber" className="sr-only">
                      Mobile Number (Required)
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#9A6F1A]" />
                      <input
                        id="contact-mobileNumber"
                        name="mobileNumber"
                        type="tel"
                        required
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="Mobile Number *"
                        className={`w-full rounded-xl border bg-[#FAF7F0] py-3 pl-10 pr-3.5 text-xs font-medium text-[#0B211C] placeholder-[#0B211C]/75 transition-colors focus:bg-white focus:outline-none sm:text-sm ${
                          errors.mobileNumber
                            ? 'border-[#C93B3B]'
                            : 'border-[#C9A24A]/45 focus:border-[#073D2D]'
                        }`}
                      />
                    </div>
                    {errors.mobileNumber && (
                      <p className="mt-1 text-[11px] font-medium text-[#C93B3B]">
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email Address (Optional) + Enquiry For (Required Dropdown) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Email Address */}
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Email Address (Optional)
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#9A6F1A]" />
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address (Optional)"
                        className={`w-full rounded-xl border bg-[#FAF7F0] py-3 pl-10 pr-3.5 text-xs font-medium text-[#0B211C] placeholder-[#0B211C]/70 transition-colors focus:bg-white focus:outline-none sm:text-sm ${
                          errors.email
                            ? 'border-[#C93B3B]'
                            : 'border-[#C9A24A]/45 focus:border-[#073D2D]'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-[11px] font-medium text-[#C93B3B]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Enquiry For Dropdown */}
                  <div>
                    <label htmlFor="contact-enquiryFor" className="sr-only">
                      Enquiry For (Required)
                    </label>
                    <div className="relative flex items-center">
                      <LayoutGrid className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#9A6F1A]" />
                      <select
                        id="contact-enquiryFor"
                        name="enquiryFor"
                        required
                        value={formData.enquiryFor}
                        onChange={handleChange}
                        className={`w-full appearance-none rounded-xl border bg-[#FAF7F0] py-3 pl-10 pr-9 text-xs font-medium text-[#0B211C] transition-colors focus:bg-white focus:outline-none sm:text-sm ${
                          errors.enquiryFor
                            ? 'border-[#C93B3B]'
                            : 'border-[#C9A24A]/45 focus:border-[#073D2D]'
                        }`}
                      >
                        <option value="">Enquiry For *</option>
                        {ENQUIRY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 h-4 w-4 text-[#37443D]" />
                    </div>
                    {errors.enquiryFor && (
                      <p className="mt-1 text-[11px] font-medium text-[#C93B3B]">
                        {errors.enquiryFor}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Your Message (Required Textarea) */}
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Your Message (Required)
                  </label>
                  <div className="relative">
                    <MessageCircle className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#9A6F1A]" />
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message *"
                      className={`w-full resize-y rounded-xl border bg-[#FAF7F0] py-3 pl-10 pr-3.5 text-xs font-medium text-[#0B211C] placeholder-[#0B211C]/75 transition-colors focus:bg-white focus:outline-none sm:text-sm ${
                        errors.message
                          ? 'border-[#C93B3B]'
                          : 'border-[#C9A24A]/45 focus:border-[#073D2D]'
                      }`}
                    />
                  </div>
                  {errors.message && (
                    <p className="mt-1 text-[11px] font-medium text-[#C93B3B]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submission Feedback Banner */}
                {submitStatus && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                      submitStatus === 'success'
                        ? 'border-[#2E8B22]/40 bg-[#E6F4EA] text-[#14532D]'
                        : 'border-[#C9A24A]/60 bg-[#F9F2E2] text-[#0B211C]'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6621]" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{statusMessage}</p>
                      {submitStatus === 'unconfigured' && (
                        <div className="mt-2 flex flex-wrap gap-3">
                          <a
                            href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
                              `${formData.enquiryFor} - ${formData.fullName}`
                            )}&body=${encodeURIComponent(
                              `Name: ${formData.fullName}\nMobile: ${formData.mobileNumber}\nEmail: ${formData.email || 'N/A'}\nEnquiry For: ${formData.enquiryFor}\n\nMessage:\n${formData.message}`
                            )}`}
                            className=" font-bold text-[#073D2D] underline"
                          >
                            Send via Email Client →
                          </a>
                          <a
                            href={`tel:${CONTACT_CONFIG.phoneHref}`}
                            className="font-bold text-[#8A6621] underline"
                          >
                            Call {CONTACT_CONFIG.phoneDisplay}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Full-Width Dark Green Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#063322] via-[#08422C] to-[#063322] py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-5px_rgba(7,61,45,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:text-[15px]"
                >
                  <Send className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:scale-105" />
                  <span>
                    {isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}