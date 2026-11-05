import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  PanelsTopLeft,
  Layers,
  BadgeCheck,
  CalendarDays,
  Trees,
  ChevronDown,
} from 'lucide-react';

// Optional: If your project has a shared Container component, uncomment below
// import Container from './Container';

// All 7 FAQ items with their exact question, answer, icon, and desktop column assignment
const FAQ_ITEMS = [
  {
    id: 'faq-1',
    column: 'left',
    icon: MapPin,
    question: 'Where is Manodhya Residency located?',
    answer:
      'The project is referenced at Bhatera Road, near Govind Palace Marriage Garden, Balaghat. The exact address and map pin will be confirmed before publication.',
  },
  {
    id: 'faq-2',
    column: 'right',
    icon: PanelsTopLeft,
    question: 'How can I explore the plots?',
    answer:
      'Open the Explore Plots page to use the interactive colony view. Select a plot to review the details currently confirmed by the project team.',
  },
  {
    id: 'faq-3',
    column: 'left',
    icon: Layers,
    question: 'Can I view plot prices on the website?',
    answer:
      'Public plot prices are not displayed on the website. Submit an enquiry to request pricing and other plot-specific information from the project team.',
  },
  {
    id: 'faq-4',
    column: 'right',
    icon: BadgeCheck,
    question: 'How can I check plot availability?',
    answer:
      'Use the plot explorer and contact the project team to confirm the latest availability. Availability shown online must reflect the current approved inventory.',
  },
  {
    id: 'faq-5',
    column: 'left',
    icon: CalendarDays,
    question: 'How can I arrange a site visit?',
    answer:
      'Select Book a Site Visit and submit your contact details and preferred visit information. The project team can follow up to confirm the appointment.',
  },
  {
    id: 'faq-6',
    column: 'right',
    icon: Trees,
    question: 'Which amenities are available at the project?',
    answer:
      'Amenities and infrastructure details will be published after the project team confirms which facilities are existing, under development or proposed.',
  },
//   {
//     id: 'faq-7',
//     column: 'left',
//     icon: FileBadge,
//     question: 'Is the project approval status confirmed?',
//     answer:
//       'Approval details will be published only after the relevant official documentation has been verified. Contact the project team for confirmed information.',
//   },
];

export default function FaqAndFinalCta() {
  const shouldReduceMotion = useReducedMotion();

  // Keep all 7 answers expanded by default to match the reference screenshot
  const [openFaqIds, setOpenFaqIds] = useState(() =>
    FAQ_ITEMS.map((item) => item.id)
  );

  // Simple function to toggle a single FAQ item open or closed
  const handleToggleFaq = (id) => {
    setOpenFaqIds((prevIds) =>
      prevIds.includes(id)
        ? prevIds.filter((itemId) => itemId !== id)
        : [...prevIds, id]
    );
  };

  // Separate items for the two-column layout (Left: 1, 3, 5, 7 | Right: 2, 4, 6)
  const leftColumnFaqs = FAQ_ITEMS.filter((item) => item.column === 'left');
  const rightColumnFaqs = FAQ_ITEMS.filter((item) => item.column === 'right');

  // Simple Framer Motion animation presets
  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const staggerCards = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  // Helper function to render an individual FAQ accordion card
  const renderFaqCard = (faq) => {
    const FaqIcon = faq.icon;
    const isExpanded = openFaqIds.includes(faq.id);

    return (
      <motion.div
        key={faq.id}
        variants={fadeUp}
        className="rounded-[20px] border border-[#C9A24A]/35 bg-[#FDFBF6]/95 shadow-[0_10px_28px_-8px_rgba(11,33,28,0.08)] transition-all duration-300 hover:border-[#C9A24A]/65 hover:shadow-[0_14px_34px_-8px_rgba(11,33,28,0.12)]"
      >
        <button
          type="button"
          onClick={() => handleToggleFaq(faq.id)}
          aria-expanded={isExpanded}
          className="flex w-full items-start gap-4 rounded-[20px] p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24A] sm:p-6"
        >
          {/* Circular Light-Gold Icon Badge */}
          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/35 bg-gradient-to-br from-[#F7E9C8] to-[#EAD19B] text-[#7A5416] shadow-inner sm:h-13 sm:w-13"
          >
            <FaqIcon className="h-5 w-5 stroke-[1.75] sm:h-6 sm:w-6" />
          </motion.div>

          {/* Question & Collapsible Answer */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-lg font-bold leading-snug text-[#0B211C] sm:text-[19px]">
                {faq.question}
              </h3>

              {/* Rotating ChevronDown Icon */}
              <ChevronDown
                className={`mt-1 h-5 w-5 shrink-0 text-[#0B211C]/75 transition-transform duration-300 ${
                  isExpanded ? 'rotate-0' : '-rotate-90'
                }`}
              />
            </div>

            {/* Smooth Expand/Collapse Answer Container */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  key="answer"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: 'auto', opacity: 1 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <p className="pt-2 text-sm leading-relaxed text-[#37443D]/95 sm:text-[14.5px]">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </button>
      </motion.div>
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F4EA] pt-0 text-[#37443D] md:pt-5 lg:pt-5">
      {/* Subtle Warm Radial Gradient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(201,162,74,0.12),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(24,53,44,0.06),transparent_50%)]"
      />

      {/* Decorative Upper-Left Corner Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 280"
        fill="none"
        className="pointer-events-none absolute -left-6 -top-4 hidden w-44 opacity-30 lg:block text-[#18352C]"
      >
        <path
          d="M10 10C55 75 95 140 140 220"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M55 75C85 65 105 80 95 105C70 100 55 85 55 75Z"
          fill="currentColor"
          fillOpacity="0.4"
        />
        <path
          d="M80 120C50 130 35 155 55 175C75 165 85 140 80 120Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M110 165C135 155 155 170 145 195C120 190 110 175 110 165Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Decorative Upper-Right Corner Botanical Leaf SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 280"
        fill="none"
        className="pointer-events-none absolute -right-6 -top-4 hidden w-48 opacity-30 lg:block text-[#18352C]"
      >
        <path
          d="M230 10C180 75 140 140 95 220"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M180 75C150 65 130 80 140 105C165 100 180 85 180 75Z"
          fill="currentColor"
          fillOpacity="0.4"
        />
        <path
          d="M155 120C185 130 200 155 180 175C160 165 150 140 155 120Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
        <path
          d="M125 165C100 155 80 170 90 195C115 190 125 175 125 165Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Subtle Lower-Left & Lower-Right Botanical Corner Accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className="pointer-events-none absolute -left-6 bottom-4 hidden w-36 opacity-20 lg:block text-[#18352C]"
      >
        <path
          d="M10 210C40 150 70 95 110 40"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M45 150C20 135 15 110 30 95C50 105 60 130 45 150Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className="pointer-events-none absolute -right-6 bottom-4 hidden w-36 opacity-20 lg:block text-[#18352C]"
      >
        <path
          d="M170 210C140 150 110 95 70 40"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M135 150C160 135 165 110 150 95C130 105 120 130 135 150Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>

      {/* Main Content Container (Max Width 1500px) */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-12 lg:px-12">
        
        {/* 1. CENTERED FAQ HEADER */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Eyebrow with Decorative Horizontal Gold Lines on Both Sides */}
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-10 bg-[#C9A24A] sm:w-12" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A6621] sm:text-sm">
              NEED TO KNOW MORE?
            </span>
            <span className="h-[1.5px] w-10 bg-[#C9A24A] sm:w-12" />
          </div>

          {/* Main Heading (H2) */}
          <h2 className="font-serif text-4xl font-bold leading-tight tracking-tight text-[#0B211C] sm:text-5xl xl:text-[56px]">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          {/* Elegant Gold Botanical Divider Below Heading */}
          <div
            aria-hidden="true"
            className="mt-4 flex items-center justify-center gap-3"
          >
            <span className="h-[1px] w-24 bg-gradient-to-r from-transparent to-[#C9A24A] sm:w-36" />
            <svg
              viewBox="0 0 36 24"
              fill="none"
              className="h-6 w-9 text-[#C9A24A]"
            >
              <path
                d="M18 2C15 8 15 14 18 20C21 14 21 8 18 2Z"
                fill="currentColor"
              />
              <path
                d="M16 20C10 17 7 12 8 7C12 9 15 14 16 20Z"
                fill="currentColor"
                fillOpacity="0.75"
              />
              <path
                d="M20 20C26 17 29 12 28 7C24 9 21 14 20 20Z"
                fill="currentColor"
                fillOpacity="0.75"
              />
            </svg>
            <span className="h-[1px] w-24 bg-gradient-to-l from-transparent to-[#C9A24A] sm:w-36" />
          </div>
        </motion.div>

        {/* 2. FAQ GRID */}
        {/* Mobile (<768px): Stacked vertically in sequential order 1 to 7 */}
        <motion.div
          variants={staggerCards}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 flex flex-col gap-4 md:hidden"
        >
          {FAQ_ITEMS.map((faq) => renderFaqCard(faq))}
        </motion.div>

        {/* Tablet, Laptop & Desktop (>=768px): Two Columns (Left: 1, 3, 5, 7 | Right: 2, 4, 6) */}
        <motion.div
          variants={staggerCards}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 hidden grid-cols-2 items-start gap-5 md:grid lg:gap-6"
        >
          {/* Left Column: Questions 1, 3, 5 and 7 */}
          <div className="flex flex-col gap-5">
            {leftColumnFaqs.map((faq) => renderFaqCard(faq))}
          </div>

          {/* Right Column: Questions 2, 4 and 6 */}
          <div className="flex flex-col gap-5">
            {rightColumnFaqs.map((faq) => renderFaqCard(faq))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}