import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarDays, Phone } from 'lucide-react';
import ResponsiveImage from '../ui/ResponsiveImage';
import entranceImage from '../../assets/hero/manodhya-entrance-gate.webp';

export default function GlobalCTA() {
  const shouldReduceMotion = useReducedMotion();
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };
  const fadeIn = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section className="w-full bg-[#F8F4EA] px-4 pt-5 pb-5 sm:px-6 md:pt-8 md:pb-8 lg:px-10 lg:pt-12 lg:pb-10">
      <div className="mx-auto max-w-[1632px]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="group relative overflow-hidden rounded-[28px] border border-[#C9A24A]/50 bg-[#0B211C] shadow-[0_24px_60px_rgba(11,33,28,0.24)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <motion.div
              variants={fadeIn}
              className="relative min-h-[260px] sm:min-h-[320px] lg:col-span-5 lg:min-h-[340px]"
            >
              <ResponsiveImage
                src={entranceImage}
                alt="Manodhya Residency Grand Entrance"
                className="h-full w-full object-cover will-change-transform motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-[#0B211C]/40 lg:block" />
            </motion.div>

            <div className="relative flex flex-col justify-center bg-gradient-to-br from-[#123129] via-[#0B211C] to-[#081915] px-6 py-10 sm:px-10 md:py-12 lg:col-span-7 lg:pl-14 lg:pr-12">
              <svg
                aria-hidden="true"
                viewBox="0 0 110 400"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -left-[72px] top-0 hidden h-full w-[90px] lg:block"
              >
                <path
                  d="M75 0 C30 130, 35 270, 0 400 L110 400 L110 0 Z"
                  fill="#102C24"
                />
                <path
                  d="M75 0 C30 130, 35 270, 0 400 L16 400 C50 270, 45 130, 90 0 Z"
                  fill="url(#globalCtaGoldCurveGradient)"
                />
                <defs>
                  <linearGradient
                    id="globalCtaGoldCurveGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#E6C56A" />
                    <stop offset="50%" stopColor="#C9A24A" />
                    <stop offset="100%" stopColor="#9A7025" />
                  </linearGradient>
                </defs>
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 160 160"
                fill="none"
                className="pointer-events-none absolute right-4 top-4 h-32 w-32 text-[#E6C56A] opacity-15"
              >
                <path
                  d="M150 20C110 50 70 90 30 140"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M110 50C85 45 70 60 80 80C100 75 110 60 110 50Z"
                  fill="currentColor"
                />
                <path
                  d="M80 85C105 95 115 115 100 130C85 120 75 100 80 85Z"
                  fill="currentColor"
                />
              </svg>

              <div className="relative z-10">
                <h2 className="font-serif text-3xl font-bold leading-tight text-[#F8F4EA] sm:text-4xl xl:text-[46px]">
                  Take the{' '}
                  <span className="bg-gradient-to-r from-[#E6C56A] via-[#C9A24A] to-[#DFBE6F] bg-clip-text text-transparent">
                    Next Step.
                  </span>
                </h2>
                <div className="mt-3 mb-4 h-[2px] w-16 bg-[#C9A24A]" />
                <p className="max-w-xl text-base leading-relaxed text-[#F8F4EA]/90 sm:text-[17px]">
                  Have questions about Manodhya Residency or want to explore the
                  project in person? Contact the project team or request a site
                  visit.
                </p>

                <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    to="/contact#book-site-visit"
                    className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] px-6 py-3.5 text-sm font-semibold text-[#0B211C] shadow-[0_10px_25px_-5px_rgba(201,162,74,0.45)] transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-5px_rgba(201,162,74,0.65)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C56A] sm:text-[15px]"
                  >
                    <CalendarDays className="h-4 w-4 text-[#0B211C] transition-transform duration-300 group-hover:scale-105" />
                    <span>Book a Site Visit</span>
                    <ArrowRight className="h-4 w-4 text-[#0B211C] transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/80 bg-[#0B211C]/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:border-[#E6C56A] hover:bg-[#18352C]/70 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C56A] sm:text-[15px]"
                  >
                    <Phone className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:scale-105" />
                    <span>Contact Us</span>
                  </Link>

                  <Link
                    to="/explore-plots"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/80 bg-[#0B211C]/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:border-[#E6C56A] hover:bg-[#18352C]/70 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C56A] sm:text-[15px]"
                  >
                    <span>Explore Plots</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
