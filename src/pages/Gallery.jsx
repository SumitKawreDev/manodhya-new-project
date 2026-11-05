// src/pages/Gallery.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Home,
  Image as ImageIcon,
  Box,
  Camera,
  Plane,
  Layers,
  BarChart3,
  LayoutGrid,
  ArrowRight,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';

// Import hero entrance image and structured gallery data
import heroEntranceImg from '../assets/hero/manodhya-entrance-gate.png';
import {
  GALLERY_CATEGORIES,
  APPROVED_FEATURED_ITEMS,
  APPROVED_GALLERY_ITEMS,
} from '../data/galleryData';

// Map category icon names to Lucide React components
const CATEGORY_ICONS = {
  Grid: LayoutGrid,
  Camera: Camera,
  Plane: Plane,
  Layers: Layers,
  Box: Box,
  ChartBar: BarChart3,
};

// Map imageType badges to appropriate small icons
const getBadgeIcon = (imageType) => {
  if (imageType.includes('SITE PHOTOGRAPH')) return Camera;
  if (imageType.includes('AERIAL')) return Plane;
  if (imageType.includes('LAYOUT PLAN')) return Layers;
  if (imageType.includes('PROGRESS')) return BarChart3;
  return Box;
};

export default function Gallery() {
  const shouldReduceMotion = useReducedMotion();
  const gallerySectionRef = useRef(null);
  const cardTriggerRefs = useRef({});

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState('All Images');

  // Lightbox state: stores the current list of images being viewed & active index
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    items: [],
    currentIndex: 0,
    triggerId: null,
  });

  // Determine which categories have at least 1 approved asset
  const availableCategories = GALLERY_CATEGORIES.filter((cat) => {
    if (cat.id === 'All Images') return true;
    return APPROVED_GALLERY_ITEMS.some((item) => item.category === cat.id);
  });

  // Filter approved gallery items by selected category
  const filteredGalleryItems =
    selectedCategory === 'All Images'
      ? APPROVED_GALLERY_ITEMS
      : APPROVED_GALLERY_ITEMS.filter(
          (item) => item.category === selectedCategory
        );

  // Smooth scroll to the main interactive gallery section
  const scrollToGalleryGrid = () => {
    gallerySectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Open Lightbox handler
  const openLightbox = (itemsList, index, triggerKey) => {
    setLightboxState({
      isOpen: true,
      items: itemsList,
      currentIndex: index,
      triggerId: triggerKey,
    });
  };

  // Close Lightbox and restore focus to the card button that opened it
  const closeLightbox = () => {
    const triggerKey = lightboxState.triggerId;
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
    if (triggerKey && cardTriggerRefs.current[triggerKey]) {
      setTimeout(() => {
        cardTriggerRefs.current[triggerKey]?.focus();
      }, 50);
    }
  };

  // Previous / Next image handlers inside Lightbox
  const showPrevImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex:
        (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
    }));
  };

  const showNextImage = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.items.length,
    }));
  };

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight) & body scroll lock
  useEffect(() => {
    if (!lightboxState.isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        showPrevImage();
      } else if (e.key === 'ArrowRight') {
        showNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxState.isOpen, lightboxState.items.length]);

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
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const activeLightboxItem =
    lightboxState.isOpen && lightboxState.items[lightboxState.currentIndex]
      ? lightboxState.items[lightboxState.currentIndex]
      : null;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4EA] text-[#37443D]">
      {/* =====================================================================
          SECTION 01 – GALLERY HERO
      ===================================================================== */}
      <section className="relative isolate min-h-[400px] w-full overflow-hidden border-b border-[#C9A24A]/25 bg-[#F8F4EA] lg:min-h-[450px]">
        {/* Full-bleed entrance image on desktop */}
        <div className="absolute inset-y-0 right-0 z-0 hidden w-[58%] lg:block">
          <img
            src={heroEntranceImg}
            alt="Manodhya Residency Grand Entrance Architectural Visualisation"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8F4EA] via-[#F8F4EA]/35 to-transparent"
          />
          <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/60 bg-[#0B211C]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#F8F4EA] shadow-md backdrop-blur-sm">
            <Box className="h-3.5 w-3.5 text-[#E6C56A]" />
            <span>Architectural Visualisation (CGI)</span>
          </div>
        </div>

        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Content Column */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative z-10 px-4 pt-28 pb-10 sm:px-8 sm:pt-32 sm:pb-12 lg:col-span-5 lg:pt-32 lg:pb-16 xl:pl-12"
            >
              {/* Breadcrumb: Home / Gallery */}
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
                <span className="font-semibold text-[#0B211C]">Gallery</span>
              </nav>

              {/* Eyebrow */}
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
                  THE MANODHYA GALLERY
                </span>
                <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
              </div>

              {/* Heading */}
              <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[52px]">
                <span className="block">See the Project from</span>
                <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                  Every Angle.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15.5px]">
                Explore the approved visual collection for Manodhya Residency,
                from site photographs and aerial views to layout imagery and
                architectural visualisations. Each image is presented with
                context so you can understand what it represents.
              </p>

              {/* Hero Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToGalleryGrid}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-6 py-3 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
                >
                  <ImageIcon className="h-4 w-4 text-[#E6C56A]" />
                  <span>Explore the Gallery</span>
                </button>

                <Link
                  to="/explore-plots"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6]/90 px-6 py-3 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3E9D2]"
                >
                  <Box className="h-4 w-4 text-[#8A6621]" />
                  <span>Explore Plots</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Grand Entrance Image with CGI Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75 }}
              className="relative h-[280px] sm:h-[360px] lg:hidden"
            >
              <img
                src={heroEntranceImg}
                alt="Manodhya Residency Grand Entrance Architectural Visualisation"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              {/* Smooth cream gradient blend at the top on mobile and tablet */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F4EA] via-transparent to-transparent lg:hidden"
              />

              {/* Required CGI Identification Badge on Hero Image */}
              <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/60 bg-[#0B211C]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#F8F4EA] shadow-md backdrop-blur-sm">
                <Box className="h-3.5 w-3.5 text-[#E6C56A]" />
                <span>Architectural Visualisation (CGI)</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – GALLERY INTRODUCTION & 5-ITEM CATEGORY STRIP
      ===================================================================== */}
      <section className="relative border-b border-[#C9A24A]/20 bg-[#F8F4EA] py-14 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          {/* Centered Heading & Description */}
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
                PROJECT VISUALS
              </span>
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
              A Closer Look at Manodhya Residency.
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              Use this gallery to review the visual material approved for
              Manodhya Residency. Current-site photographs, aerial imagery,
              layout references and proposed visualisations may represent
              different stages or purposes. Labels help distinguish actual site
              conditions from illustrative concepts.
            </p>
          </motion.div>

          {/* Horizontal 5-Item Category Information Strip */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 rounded-[22px] border border-[#C9A24A]/40 bg-[#FDFBF6]/95 px-4 py-6 shadow-[0_10px_30px_-10px_rgba(11,33,28,0.08)] sm:px-8"
          >
            <div className="grid grid-cols-1 divide-y divide-[#C9A24A]/25 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
              {GALLERY_CATEGORIES.filter((c) => c.stripTitle).map((cat) => {
                const IconComponent = CATEGORY_ICONS[cat.iconName] || Box;
                return (
                  <div
                    key={cat.id}
                    className="flex flex-col items-center justify-center px-4 py-4 text-center first:pt-0 last:pb-0 sm:py-3 lg:py-2"
                  >
                    <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6E9CE]/75 text-[#8A6621]">
                      <IconComponent className="h-6 w-6 stroke-[1.75]" />
                    </div>
                    <h3 className="text-xs font-bold text-[#0B211C] sm:text-[13.5px]">
                      {cat.stripTitle}
                    </h3>
                    {cat.stripNote && (
                      <span className="mt-0.5 text-[11px] text-[#37443D]/85">
                        {cat.stripNote}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Supporting Italic Line Pill */}
          {/* <div className="mt-5 text-center">
            <p className="inline-block rounded-full bg-[#EFEAD8]/80 px-6 py-2 font-serif text-sm italic text-[#0B211C] sm:text-[15px]">
              Approved imagery. Clear context. A better-informed project visit.
            </p>
          </div> */}
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – FEATURED VIEWS (4 Curated Cards)
      ===================================================================== */}
      <section className="relative border-b border-[#C9A24A]/20 bg-[#F4F1E6] py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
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
                FEATURED VIEWS
              </span>
              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
              A Visual Introduction to the Project.
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              Start with a curated selection of approved imagery that helps
              visitors understand the project, its layout and the current site
              context.
            </p>
          </motion.div>

          {/* 4 Featured Cards Row */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {APPROVED_FEATURED_ITEMS.map((item, idx) => {
              const BadgeIcon = getBadgeIcon(item.imageType);
              const triggerKey = `featured-${item.id}`;

              return (
                <motion.article
                  key={item.id}
                  variants={fadeUp}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#C9A24A]/40 bg-[#FDFBF6] shadow-[0_10px_28px_-8px_rgba(11,33,28,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-8px_rgba(11,33,28,0.16)]"
                >
                  {/* Clickable Image Area */}
                  <button
                    ref={(el) => {
                      cardTriggerRefs.current[triggerKey] = el;
                    }}
                    type="button"
                    onClick={() =>
                      openLightbox(APPROVED_FEATURED_ITEMS, idx, triggerKey)
                    }
                    className="relative h-48 w-full overflow-hidden bg-[#18352C] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Top-Left Image Type Badge */}
                    <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/50 bg-[#FDFBF6]/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B211C] shadow-sm">
                      <BadgeIcon className="h-3 w-3 text-[#8A6621]" />
                      <span>{item.imageType}</span>
                    </span>

                    {/* Hover Fullscreen Indicator */}
                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B211C]/80 text-[#E6C56A] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  {/* Card Caption Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#0B211C]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#37443D]/95 sm:text-[13px]">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* Centered "View All Images ->" Button */}
          {/* <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Images');
                scrollToGalleryGrid();
              }}
              className="group inline-flex items-center gap-3 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-8 py-3.5 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
            >
              <LayoutGrid className="h-4 w-4 text-[#E6C56A]" />
              <span>View All Images</span>
              <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div> */}
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – EXPLORE BY CATEGORY (Interactive Filter Bar + Main Grid)
      ===================================================================== */}
      <section
        ref={gallerySectionRef}
        id="gallery-grid"
        className="scroll-mt-24 bg-[#F8F4EA] pt-14 md:pt-20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
              EXPLORE BY CATEGORY
            </span>
            <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
          </div>

          {/* Heading + Horizontal Filter Chips Row */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#C9A24A]/25 pb-6 lg:flex-row lg:items-center">
            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl">
              Explore by Category
            </h2>

            {/* Horizontally Scrollable Filter Chips on Mobile, Wrap on Desktop */}
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex w-full items-center gap-2.5 overflow-x-auto pb-2 lg:w-auto lg:flex-wrap lg:pb-0"
            >
              {availableCategories.map((cat) => {
                const ChipIcon = CATEGORY_ICONS[cat.iconName] || Box;
                const isActive = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                      isActive
                        ? 'border-[#073D2D] bg-[#073D2D] text-white shadow-sm'
                        : 'border-[#C9A24A]/50 bg-[#FDFBF6] text-[#0B211C] hover:bg-[#F2E8CF]'
                    }`}
                  >
                    {cat.id !== 'All Images' && (
                      <ChipIcon
                        className={`h-3.5 w-3.5 ${
                          isActive ? 'text-[#E6C56A]' : 'text-[#8A6621]'
                        }`}
                      />
                    )}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Gallery Grid or Empty State */}
          {filteredGalleryItems.length === 0 ? (
            <div className="mt-10 rounded-[22px] border border-[#C9A24A]/40 bg-[#FDFBF6] p-10 text-center">
              <p className="font-serif text-lg font-bold text-[#0B211C]">
                There are no images in this category yet. Please check back
                later or contact the project team for more information.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All Images')}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#073D2D] px-6 py-2.5 text-xs font-semibold text-white"
              >
                Reset Filter (View All)
              </button>
            </div>
          ) : (
            <motion.div
              key={selectedCategory}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {filteredGalleryItems.map((item, index) => {
                const BadgeIcon = getBadgeIcon(item.imageType);
                const triggerKey = `grid-${item.id}`;

                return (
                  <motion.article
                    key={item.id}
                    variants={fadeUp}
                    className="group flex flex-col overflow-hidden rounded-[20px] border border-[#C9A24A]/40 bg-[#FDFBF6] shadow-[0_10px_28px_-8px_rgba(11,33,28,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-8px_rgba(11,33,28,0.16)]"
                  >
                    {/* Image Button Trigger for Lightbox */}
                    <button
                      ref={(el) => {
                        cardTriggerRefs.current[triggerKey] = el;
                      }}
                      type="button"
                      onClick={() =>
                        openLightbox(filteredGalleryItems, index, triggerKey)
                      }
                      className="relative h-48 w-full overflow-hidden bg-[#18352C] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Top-Left Image Type Pill Badge */}
                      <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/50 bg-[#FDFBF6]/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B211C] shadow-sm">
                        <BadgeIcon className="h-3 w-3 text-[#8A6621]" />
                        <span>{item.imageType}</span>
                      </span>

                      {/* Subtle Fullscreen Zoom Icon on Hover */}
                      <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B211C]/80 text-[#E6C56A] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#0B211C]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#37443D]/95 sm:text-[13px]">
                          {item.caption}
                        </p>
                      </div>

                      {/* Optional Verified Date Badge + View Image Action */}
                      <div className="mt-4 flex items-center justify-between border-t border-[#C9A24A]/20 pt-3 text-xs">
                        {item.date ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#37443D]/85">
                            <Calendar className="h-3.5 w-3.5 text-[#8A6621]" />
                            <span>{item.date}</span>
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-[#8A6621]">
                            Approved Project Visual
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            openLightbox(filteredGalleryItems, index, triggerKey)
                          }
                          className="font-semibold text-[#073D2D] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A]"
                        >
                          View Image
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>
      
      {/* =====================================================================
          FULLSCREEN LIGHTBOX VIEWER MODAL
      ===================================================================== */}
      <AnimatePresence>
        {lightboxState.isOpen && activeLightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#071914]/95 p-4 text-[#F8F4EA] backdrop-blur-md sm:p-6"
          >
            {/* Top Bar: Counter + Image Type Badge + Close Button */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#C9A24A]/50 bg-[#0B211C] px-3.5 py-1 text-xs font-semibold text-[#E6C56A]">
                  Image {lightboxState.currentIndex + 1} of{' '}
                  {lightboxState.items.length}
                </span>
                <span className="rounded-full bg-[#FDFBF6]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {activeLightboxItem.imageType}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close Image"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24A]/60 bg-[#0B211C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#18352C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C56A]"
              >
                <span>Close</span>
                <X className="h-4 w-4 text-[#E6C56A]" />
              </button>
            </div>

            {/* Center Image & Previous / Next Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
            >
              {/* Previous Image Button */}
              <button
                type="button"
                onClick={showPrevImage}
                aria-label="Previous Image"
                className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24A]/60 bg-[#0B211C]/90 text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#18352C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C56A] sm:left-4 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-6 w-6 text-[#E6C56A]" />
              </button>

              {/* Selected Fullscreen Image */}
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                className="max-h-[70vh] max-w-full rounded-2xl border border-[#C9A24A]/45 object-contain shadow-2xl"
              />

              {/* Next Image Button */}
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next Image"
                className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24A]/60 bg-[#0B211C]/90 text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#18352C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C56A] sm:right-4 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-6 w-6 text-[#E6C56A]" />
              </button>
            </div>

            {/* Bottom Caption Panel */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto w-full max-w-3xl rounded-2xl border border-[#C9A24A]/35 bg-[#0B211C]/90 px-6 py-4 text-center shadow-lg"
            >
              <h3 className="font-serif text-lg font-bold text-[#E6C56A] sm:text-xl">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F8F4EA]/90 sm:text-sm">
                {activeLightboxItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}