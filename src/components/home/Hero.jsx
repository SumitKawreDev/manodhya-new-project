import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { LayoutGrid, ArrowRight, Calendar, MapPin } from 'lucide-react';
import ResponsiveImage from '../ui/ResponsiveImage';
import heroPosterManifest from '../../heroPosterManifest.json';

/**
 * REPLACEABLE HERO VIDEO & POSTER ASSET PATHS
 * Place your approved production files in:
 * - manodhya/frontend/public/assets/hero/manodhya-hero-desktop.mp4
 * - manodhya/frontend/public/assets/hero/manodhya-hero-mobile.mp4
 * - manodhya/frontend/public/assets/hero/manodhya-hero-poster.png
 */
const HERO_VIDEO_DESKTOP =
  import.meta.env.VITE_HERO_VIDEO_DESKTOP ||
  '/assets/hero/manodhya-hero-desktop.mp4';

const HERO_VIDEO_MOBILE =
  import.meta.env.VITE_HERO_VIDEO_MOBILE ||
  '/assets/hero/manodhya-hero-mobile.mp4';

const HERO_VIDEO_POSTER =
  import.meta.env.VITE_HERO_VIDEO_POSTER ||
  heroPosterManifest.src;
const HERO_VIDEO_POSTER_SRCSET = import.meta.env.VITE_HERO_VIDEO_POSTER
  ? undefined
  : heroPosterManifest.srcSet;

export default function Hero() {
  const videoRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoSource, setVideoSource] = useState(HERO_VIDEO_DESKTOP);
  const mobileSourceFailed = useRef(false);

  // Select sources in React; HTML <source media> is not consistently re-evaluated
  // when the viewport changes after the video element has loaded.
  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const updateSource = () => {
      setVideoStarted(false);
      setVideoFailed(false);
      setVideoSource(media.matches && !mobileSourceFailed.current
        ? HERO_VIDEO_MOBILE
        : HERO_VIDEO_DESKTOP);
    };
    updateSource();
    media.addEventListener?.('change', updateSource);
    return () => media.removeEventListener?.('change', updateSource);
  }, []);

  // Respect prefers-reduced-motion for background video playback
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (prefersReducedMotion || videoFailed) {
      videoEl.pause();
      return;
    }

    // Retry when data becomes available. A rejected play() can be a temporary
    // browser policy decision; keep the poster visible and let media events retry.
    const attemptPlayback = () => {
      if (prefersReducedMotion || videoEl !== videoRef.current) return;
      const playPromise = videoEl.play();
      playPromise?.catch(() => {});
    };
    if (videoEl.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) attemptPlayback();
    return undefined;
  }, [prefersReducedMotion, videoFailed, videoSource]);

  const attemptPlayback = () => {
    if (prefersReducedMotion || videoFailed) return;
    const playPromise = videoRef.current?.play();
    playPromise?.catch(() => {});
  };

  const handleVideoError = () => {
    if (videoSource === HERO_VIDEO_MOBILE && !mobileSourceFailed.current) {
      mobileSourceFailed.current = true;
      setVideoStarted(false);
      setVideoSource(HERO_VIDEO_DESKTOP);
      return;
    }
    setVideoFailed(true);
    setVideoStarted(false);
  };

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  // Framer Motion staggered reveal variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.1 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="home-hero"
      aria-label="Manodhya Residency Hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#081A14] text-white select-none"
    >
      {/* 1. BACKGROUND VIDEO & ATMOSPHERIC FALLBACK LAYER */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Golden-Hour Twilight Fallback Backdrop (Always active behind video/poster) */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 86% 18%, rgba(255, 214, 130, 0.42) 0%, rgba(224, 158, 70, 0.18) 26%, rgba(12, 34, 26, 0) 58%),
              linear-gradient(180deg, #1A333B 0%, #162B23 38%, #0B1F17 75%, #07140F 100%)
            `,
          }}
          aria-hidden="true"
        />

        {/* Optional Poster Image Fallback Layer */}
        <ResponsiveImage
            src={HERO_VIDEO_POSTER}
            srcSet={HERO_VIDEO_POSTER_SRCSET}
            alt=""
            aria-hidden="true"
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className={`absolute inset-0 z-[1] w-full h-full object-cover object-center transition-opacity duration-700 ${videoStarted ? 'opacity-0' : 'opacity-100'}`}
          />

        {/* Full-Width HTML5 Background Video */}
        {!videoFailed && !prefersReducedMotion && (
          <video
            ref={videoRef}
            key={videoSource}
            src={videoSource}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedData={attemptPlayback}
            onCanPlay={attemptPlayback}
            onPlaying={() => setVideoStarted(true)}
            onError={handleVideoError}
            className="absolute inset-0 z-[2] w-full h-full object-cover object-center scale-[1.01]"
            aria-hidden="true"
          />
        )}

        {/* Left-Weighted Dark Gradient Overlay for Crisp Typography Readability */}
        <div
          className="absolute inset-0 z-[3] bg-gradient-to-r from-[#05120D]/92 via-[#071912]/72 via-45% to-[#071912]/15"
          aria-hidden="true"
        />

        {/* Top & Bottom Subtle Vignette for Navbar Contrast and Scroll Indicator Clarity */}
        <div
          className="absolute inset-0 z-[4] bg-gradient-to-b from-black/35 via-transparent to-black/65"
          aria-hidden="true"
        />
      </div>

      {/* 2. MAIN HERO CONTENT AREA (Left-Aligned ~6-7% on Desktop) */}
      <div className="relative z-10 flex-1 flex items-center w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-12 lg:px-[6.5%] pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[620px] xl:max-w-[660px] 3xl:max-w-[720px] text-left"
        >
          {/* EYEBROW */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 mb-4 sm:mb-5"
          >
            <span
              className="w-7 sm:w-9 h-[1.5px] bg-[#DFB960] shrink-0"
              aria-hidden="true"
            />
            <span className="font-sans text-[11px] xs:text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#DFB960]">
              A NEW WAY TO CALL IT HOME
            </span>
          </motion.div>

          {/* MAIN HEADING */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-normal text-white text-[36px] xs:text-[42px] sm:text-[54px] md:text-[62px] lg:text-[68px] xl:text-[74px] 3xl:text-[82px] leading-[1.08] tracking-[-0.015em] select-text"
            style={{
              fontFamily: "'Playfair Display', 'Cinzel', Georgia, serif",
            }}
          >
            <span className="block text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
              A Place to Build
            </span>
            <span className="block mt-1 bg-gradient-to-r from-[#F0D27E] via-[#DFB758] to-[#C99B3B] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]">
              Your Future.
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            variants={itemVariants}
            className="mt-5 sm:mt-6 font-sans text-[14.5px] sm:text-[16px] lg:text-[16.5px] 3xl:text-[18px] leading-[1.7] text-white/85 max-w-[540px] 3xl:max-w-[600px] font-normal select-text"
          >
            Discover Manodhya Residency — a thoughtfully planned residential
            plotted development in Balaghat, Madhya Pradesh. Explore the layout,
            discover the project and take the first step towards finding your
            future plot.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            variants={itemVariants}
            className="mt-7 sm:mt-9 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3.5 sm:gap-4"
          >
            {/* Primary CTA: Explore Plots */}
            <Link
              to="/explore-plots"
              className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#E6C56A] via-[#DAB352] to-[#C89B38] text-[#0B241A] font-sans font-semibold text-[14.5px] sm:text-[15px] tracking-[-0.01em] shadow-[0_10px_28px_-6px_rgba(218,179,82,0.5)] hover:shadow-[0_14px_34px_-6px_rgba(218,179,82,0.68)] hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C56A]"
            >
              <LayoutGrid
                className="w-[18px] h-[18px] text-[#0B241A] stroke-[2] shrink-0"
                aria-hidden="true"
              />
              <span>Explore Plots</span>
              <ArrowRight
                className="w-4 h-4 text-[#0B241A] stroke-[2.2] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                aria-hidden="true"
              />
            </Link>

            {/* Secondary CTA: Book a Site Visit */}
            <Link
              to="/contact#book-site-visit"
              className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-black/30 hover:bg-white/15 backdrop-blur-md border border-white/55 hover:border-white text-white font-sans font-medium text-[14.5px] sm:text-[15px] tracking-[-0.01em] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C56A]"
            >
              <Calendar
                className="w-[17px] h-[17px] text-[#E6C56A] group-hover:text-white transition-colors stroke-[1.9] shrink-0"
                aria-hidden="true"
              />
              <span>Book a Site Visit</span>
            </Link>
          </motion.div>

          {/* LOCATION LINE */}
          <motion.div
            variants={itemVariants}
            className="mt-7 sm:mt-8 flex items-center gap-2.5 sm:gap-3"
          >
            <MapPin
              className="w-[18px] h-[18px] text-[#DFB960] shrink-0 stroke-[2]"
              aria-hidden="true"
            />
            <span className="font-sans text-[13.5px] sm:text-[14.5px] text-white/90 tracking-wide select-text">
              Bhatera Road, Balaghat, Madhya Pradesh
            </span>
            <span
              className="hidden sm:block w-16 md:w-24 h-[1px] bg-gradient-to-r from-[#DFB960]/70 to-transparent ml-2"
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* 3. BOTTOM-LEFT SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.1 : 0.7,
          delay: prefersReducedMotion ? 0 : 0.75,
        }}
        className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-8 md:px-12 lg:px-[6.5%] pb-6 sm:pb-8"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll down to explore more sections"
          className="group inline-flex items-center gap-3 text-white/80 hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFB960] rounded-md py-1"
        >
          {/* Minimal Mouse Outline Icon */}
          <span className="w-[20px] h-[30px] rounded-full border border-white/65 group-hover:border-[#DFB960] flex items-start justify-center p-1.5 transition-colors duration-200">
            <motion.span
              animate={
                prefersReducedMotion
                  ? { y: 0 }
                  : { y: [0, 7, 0], opacity: [1, 0.35, 1] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="w-[2px] h-[6px] rounded-full bg-white group-hover:bg-[#DFB960] transition-colors"
            />
          </span>

          {/* Vertical Thin Divider */}
          <span
            className="h-5 w-[1px] bg-white/35 group-hover:bg-[#DFB960]/60 transition-colors"
            aria-hidden="true"
          />

          <span className="font-sans text-[12.5px] sm:text-[13px] tracking-wide text-white/85 group-hover:text-white">
            Scroll to explore
          </span>
        </button>
      </motion.div>
    </section>
  );
}
