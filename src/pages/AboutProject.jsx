// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion, useReducedMotion } from 'framer-motion';
// import {
//   Home,
//   Box,
//   Calendar,
//   Flower2,
//   Building2,
//   Layers,
//   MapPin,
//   LayoutGrid,
//   ShieldCheck,
//   FileText,
//   Mail,
//   ArrowRight,
//   Search,
//   Handshake,
//   Users,
// } from 'lucide-react';

// // 1. Update these 6 filenames to match the exact filenames inside your src/assets/hero/ folder
// import heroEntranceImg from '../assets/about/manodhya-entrance-gate.png';
// import interactiveLaptopImg from '../assets/about/interactive-plot-laptop.png';
// import colony3dViewImg from '../assets/about/explore-layout-aerial.png';
// import directEnquiriesMobileImg from '../assets/about/direct-enquiries-mobile.png';
// import visionGreeneryImg from '../assets/about/green-areas.png';

// // Section 2 Data: 6 "The Project at a Glance" Cards
// const GLANCE_CARDS = [
//   {
//     id: 'project',
//     label: 'PROJECT',
//     value: 'Manodhya Residency',
//     note: null,
//     icon: Flower2,
//   },
//   {
//     id: 'developer',
//     label: 'DEVELOPER',
//     value: 'Developed under Nema Group',
//     note: null,
//     icon: Building2,
//   },
//   {
//     id: 'project-type',
//     label: 'PROJECT TYPE',
//     value: 'Residential plotted-colony development',
//     note: null,
//     icon: Layers,
//   },
//   {
//     id: 'location',
//     label: 'LOCATION',
//     value: 'Bhatera Road, Balaghat, Madhya Pradesh',
//     note: '(exact address pending verification)',
//     icon: MapPin,
//   },
//   {
//     id: 'plot-inventory',
//     label: 'PLOT INVENTORY',
//     value: 'Approximate planning range supplied:',
//     highlightValue: '100–200 plots.',
//     note: 'Exact count and records are pending layout audit.',
//     icon: LayoutGrid,
//   },
//   {
//     id: 'approval-status',
//     label: 'APPROVAL STATUS',
//     value: 'Pending official-document verification.',
//     note: "Do not publish 'TNCP Approved' as a confirmed claim until supporting records are checked.",
//     icon: ShieldCheck,
//   },
// ];

// // Section 3 Data: 4 "Explore with Clarity" Cards
// const CLARITY_CARDS = [
//   {
//     id: 'interactive-exploration',
//     title: 'Interactive Plot Exploration',
//     description:
//       'Explore the master plan and select a plot to review its confirmed details.',
//     image: interactiveLaptopImg,
//     icon: Box,
//   },
//   {
//     id: '3d-colony-view',
//     title: '3D Colony View',
//     description:
//       'Explore the colony through a browser-based 3D view integrated into the Explore Plots page, with an agreed fallback for devices that cannot use 3D.',
//     image: colony3dViewImg,
//     icon: Box,
//   },
//   {
//     id: 'project-information',
//     title: 'Project Information',
//     description:
//       'Review approved project information, verified location details and confirmed amenities.',
//     icon: FileText,
//   },
//   {
//     id: 'direct-enquiries',
//     title: 'Direct Enquiries',
//     description:
//       'Ask about a selected plot or request a site visit through the website.',
//     image: directEnquiriesMobileImg,
//     icon: Mail,
//   },
// ];

// // Section 4 Data: 3 "Our Approach" Value Cards
// const APPROACH_ITEMS = [
//   {
//     id: 'clarity',
//     title: 'Clarity',
//     description: 'Present project details in a way that is easy to understand.',
//     icon: Search,
//   },
//   {
//     id: 'transparency',
//     title: 'Transparency',
//     description:
//       'Publish plot information, amenities and approval claims only after verification.',
//     icon: Handshake,
//   },
//   {
//     id: 'assistance',
//     title: 'Assistance',
//     description:
//       'Provide a simple and direct way to connect with the project team for further information.',
//     icon: Users,
//   },
// ];

// export default function AboutProject() {
//   const shouldReduceMotion = useReducedMotion();

//   // Simple, readable Framer Motion variants
//   const fadeUp = {
//     hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: 'easeOut' },
//     },
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: shouldReduceMotion ? 0 : 0.1,
//         delayChildren: shouldReduceMotion ? 0 : 0.1,
//       },
//     },
//   };

//   return (
//     <main className="min-h-screen overflow-hidden bg-[#F8F4EA] text-[#37443D]">
//       {/* =====================================================================
//           1. ABOUT HERO SECTION
//       ===================================================================== */}
//       <section className="relative overflow-hidden border-b border-[#C9A24A]/25 bg-[#F8F4EA]">
//         <div className="mx-auto max-w-[1400px] px-0 sm:px-0 py-20 sm:py-20 lg:py-20">
//           <div className="grid grid-cols-1 items-center lg:grid-cols-12">
//             {/* Left Content Column */}
//             <motion.div
//               variants={fadeUp}
//               initial="hidden"
//               animate="visible"
//               className="relative z-10 px-4 py-10 sm:px-8 lg:col-span-5 lg:py-16 xl:pl-12"
//             >
//               {/* Breadcrumb */}
//               <nav
//                 aria-label="Breadcrumb"
//                 className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#37443D]"
//               >
//                 <Link
//                   to="/"
//                   className="inline-flex items-center gap-1 hover:text-[#0B211C]"
//                 >
//                   <Home className="h-3.5 w-3.5 text-[#8A6621]" />
//                   <span>Home</span>
//                 </Link>
//                 <span className="text-[#C9A24A]">/</span>
//                 <span className="font-semibold text-[#0B211C]">
//                   About Project
//                 </span>
//               </nav>

//               {/* Eyebrow */}
//               <div className="mb-3 flex items-center gap-3">
//                 <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
//                 <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
//                   ABOUT THE PROJECT
//                 </span>
//                 <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
//               </div>

//               {/* Heading */}
//               <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[52px]">
//                 <span className="block">A Place to Plan Your</span>
//                 <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
//                   Next Chapter.
//                 </span>
//               </h1>

//               {/* Description */}
//               <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15.5px]">
//                 Manodhya Residency is a residential plotted-colony project
//                 developed under Nema Group in Balaghat, Madhya Pradesh. The
//                 project brings plot discovery and project enquiries together,
//                 helping prospective buyers explore the colony layout and connect
//                 with the project team for confirmed information.
//               </p>

//               {/* Buttons */}
//               <div className="mt-7 flex flex-wrap items-center gap-3.5">
//                 <Link
//                   to="/explore-plots"
//                   className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-6 py-3 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
//                 >
//                   <Box className="h-4 w-4 text-[#E6C56A]" />
//                   <span>Explore Plots</span>
//                 </Link>

//                 <Link
//                   to="/contact#book-site-visit"
//                   className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6]/90 px-6 py-3 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3E9D2]"
//                 >
//                   <Calendar className="h-4 w-4 text-[#8A6621]" />
//                   <span>Book a Site Visit</span>
//                 </Link>
//               </div>
//             </motion.div>
            
//             {/* Right Grand Entrance Image */}
//             <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-7 lg:min-h-[440px]">
//               <img
//                 src={heroEntranceImg}
//                 alt="Manodhya Residency Grand Entrance"
//                 className="h-full w-full object-cover"
//               />
//               {/* Smooth Cream Gradient Blend on Left Edge (Desktop) & Top Edge (Mobile) */}
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F8F4EA] via-[#F8F4EA]/35 to-transparent lg:block"
//               />
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F8F4EA] via-transparent to-transparent lg:hidden"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =====================================================================
//           2. THE PROJECT AT A GLANCE (6 Equal-Width Cards)
//       ===================================================================== */}
//       <section className="relative border-b border-[#C9A24A]/20 bg-[#F8F4EA] py-14 md:py-20">
//         <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-12">
//           {/* Section Header */}
//           <motion.div
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.25 }}
//             className="mx-auto max-w-3xl text-center"
//           >
//             <div className="mb-2.5 flex items-center justify-center gap-3">
//               <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
//               <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
//                 THE PROJECT AT A GLANCE
//               </span>
//               <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
//             </div>

//             <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
//               Discover Manodhya Residency
//             </h2>

//             <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
//               Manodhya Residency is being presented as a residential
//               plotted-colony development in Balaghat, Madhya Pradesh. The
//               website is designed to make the project easier to explore through
//               an interactive master plan, plot-specific information, project
//               imagery and direct enquiry options.
//             </p>
//           </motion.div>

//           {/* Six Information Cards Grid */}
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.15 }}
//             className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
//           >
//             {GLANCE_CARDS.map((card) => {
//               const CardIcon = card.icon;
//               return (
//                 <motion.div
//                   key={card.id}
//                   variants={fadeUp}
//                   className="flex flex-col justify-between rounded-[18px] border border-[#C9A24A]/45 bg-[#FDFBF6]/90 p-5 shadow-[0_8px_24px_-8px_rgba(11,33,28,0.08)]"
//                 >
//                   <div>
//                     {/* Gold Outline Icon */}
//                     <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5E9CE]/70 text-[#8A6621]">
//                       <CardIcon className="h-6 w-6 stroke-[1.75]" />
//                     </div>

//                     {/* Uppercase Label */}
//                     <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A6621]">
//                       {card.label}
//                     </p>

//                     {/* Primary Value */}
//                     <p
//                       className={`mt-1.5 font-serif text-[#0B211C] ${
//                         card.id === 'plot-inventory' ||
//                         card.id === 'approval-status'
//                           ? 'font-sans text-xs font-medium leading-relaxed text-[#37443D]'
//                           : 'text-[16px] font-bold leading-snug'
//                       }`}
//                     >
//                       {card.value}
//                       {card.highlightValue && (
//                         <strong className="mt-0.5 block font-sans text-sm font-bold text-[#0B211C]">
//                           {card.highlightValue}
//                         </strong>
//                       )}
//                     </p>

//                     {/* Supporting Qualification Note */}
//                     {card.note && (
//                       <p className="mt-2 text-[11.5px] leading-relaxed text-[#37443D]/90">
//                         {card.note}
//                       </p>
//                     )}
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </section>

//       {/* =====================================================================
//           3. EXPLORE WITH CLARITY (4 Image Cards + Centered CTA)
//       ===================================================================== */}
//       <section className="relative border-b border-[#C9A24A]/20 bg-[#F4F2EA] py-14 md:py-20">
//         <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-12">
//           {/* Section Header */}
//           <motion.div
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.25 }}
//             className="mx-auto max-w-3xl text-center"
//           >
//             <div className="mb-2.5 flex items-center justify-center gap-3">
//               <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
//               <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621]">
//                 EXPLORE WITH CLARITY
//               </span>
//               <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
//             </div>

//             <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
//               A Clearer Way to Explore the Project.
//             </h2>

//             <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
//               The Manodhya Residency website is designed to give prospective
//               buyers a useful starting point: explore the colony layout, select
//               a plot to review the details available, browse approved project
//               visuals and contact the project team with questions.
//             </p>
//           </motion.div>

//           {/* Four Cards with Images */}
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.15 }}
//             className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
//           >
//             {CLARITY_CARDS.map((card) => {
//               const CardIcon = card.icon;
//               return (
//                 <motion.div
//                   key={card.id}
//                   variants={fadeUp}
//                   className="group flex flex-col overflow-hidden rounded-[20px] border border-[#C9A24A]/35 bg-[#FDFBF6] shadow-[0_10px_28px_-8px_rgba(11,33,28,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-8px_rgba(11,33,28,0.16)]"
//                 >
//                   {/* Top Image */}
//                   <div className="h-44 w-full overflow-hidden bg-[#18352C] sm:h-48">
//                     <img
//                       src={card.image}
//                       alt={card.title}
//                       className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
//                     />
//                   </div>

//                   {/* Bottom Content Area */}
//                   <div className="flex flex-1 items-start gap-3 p-5">
//                     <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5E9CE]/80 text-[#8A6621]">
//                       <CardIcon className="h-5 w-5 stroke-[1.75]" />
//                     </div>
//                     <div>
//                       <h3 className="font-serif text-[17px] font-bold leading-snug text-[#0B211C]">
//                         {card.title}
//                       </h3>
//                       <p className="mt-1.5 text-xs leading-relaxed text-[#37443D]/95 sm:text-[13px]">
//                         {card.description}
//                       </p>
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </motion.div>

//           {/* Centered CTA Button */}
//           <div className="mt-10 text-center">
//             <Link
//               to="/explore-plots"
//               className="group inline-flex items-center gap-3 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-8 py-3.5 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
//             >
//               <Box className="h-4 w-4 text-[#E6C56A]" />
//               <span>Explore the Master Plan</span>
//               <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* =====================================================================
//           4. OUR VISION + OUR APPROACH (Side by Side on Desktop)
//       ===================================================================== */}
//       <section className="relative overflow-hidden bg-[#F8F4EA] pt-14 md:pt-20">
//         <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-12">
//           <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:divide-x lg:divide-[#C9A24A]/30 lg:gap-0">
            
//             {/* LEFT COLUMN – OUR VISION */}
//             <motion.div
//               variants={fadeUp}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.25 }}
//               className="flex flex-col justify-between lg:col-span-6 lg:pr-12"
//             >
//               <div>
//                 <div className="mb-2.5 flex items-center gap-3">
//                   <span className="h-[1.5px] w-8 bg-[#C9A24A]" />
//                   <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
//                     OUR VISION
//                   </span>
//                 </div>

//                 <h2 className="font-serif text-3xl font-bold leading-[1.15] text-[#0B211C] sm:text-4xl">
//                   <span className="block">Helping You Explore the</span>
//                   <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
//                     Possibilities of Home.
//                   </span>
//                 </h2>

//                 <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
//                   Our vision for Manodhya Residency is to present a residential
//                   plotted-colony project with clarity, accessible information
//                   and a straightforward way for prospective buyers to explore
//                   the layout and connect with the project team.
//                 </p>

//                 <p className="mt-4 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
//                   We aim to make project discovery easier by bringing the master
//                   plan, confirmed plot information and enquiry options into one
//                   clear digital experience.
//                 </p>
//               </div>

//               {/* Lower Decorative Landscaped Greenery Visual */}
//               <div className="relative -mx-4 mt-8 h-48 overflow-hidden rounded-t-2xl sm:mx-0 sm:h-56">
//                 <img
//                   src={visionGreeneryImg}
//                   alt="Manodhya Residency Landscaped Green Surroundings"
//                   className="h-full w-full object-cover"
//                 />
//                 {/* Soft Top & Right Cream Fade to Blend Seamlessly into the Section */}
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8F4EA] via-transparent to-transparent"
//                 />
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F8F4EA]/90"
//                 />
//               </div>
//             </motion.div>

//             {/* RIGHT COLUMN – OUR APPROACH */}
//             <motion.div
//               variants={fadeUp}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.25 }}
//               className="pb-14 lg:col-span-6 lg:pl-12 md:pb-20"
//             >
//               <div className="mb-2.5 flex items-center gap-3">
//                 <span className="h-[1.5px] w-8 bg-[#C9A24A]" />
//                 <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
//                   OUR APPROACH
//                 </span>
//                 <span className="h-[1.5px] w-8 bg-[#C9A24A]" />
//               </div>

//               <h2 className="font-serif text-3xl font-bold leading-[1.15] text-[#0B211C] sm:text-4xl">
//                 <span className="block">Information That Helps You</span>
//                 <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
//                   Take the Next Step.
//                 </span>
//               </h2>

//               <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
//                 Our approach is to help visitors understand the project, explore
//                 plot references and request the information they need through a
//                 clear and accessible website experience.
//               </p>

//               {/* Three Compact Value Cards */}
//               <div className="mt-6 space-y-3.5">
//                 {APPROACH_ITEMS.map((item) => {
//                   const ItemIcon = item.icon;
//                   return (
//                     <div
//                       key={item.id}
//                       className="flex items-center gap-4 rounded-2xl border border-[#C9A24A]/30 bg-[#FDFBF6]/95 p-4 shadow-sm"
//                     >
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAECD7] text-[#0B211C]">
//                         <ItemIcon className="h-5 w-5 stroke-[1.75]" />
//                       </div>
//                       <div>
//                         <h3 className="font-serif text-base font-bold text-[#0B211C] sm:text-[17px]">
//                           {item.title}
//                         </h3>
//                         <p className="mt-0.5 text-xs leading-relaxed text-[#37443D] sm:text-[13.5px]">
//                           {item.description}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* =====================================================================
//           5. FINAL CTA BANNER (Full-Width Dark Forest-Green Section)
//       ===================================================================== */}
//       <section className="relative overflow-hidden border-t border-[#C9A24A]/40 bg-gradient-to-r from-[#07261D] via-[#0B2E23] to-[#07261D] py-8 text-[#F8F4EA]">
//         {/* Decorative Gold Wave Line SVG */}
//         <svg
//           aria-hidden="true"
//           viewBox="0 0 1440 120"
//           fill="none"
//           preserveAspectRatio="none"
//           className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
//         >
//           <path
//             d="M0 95 C360 40, 720 130, 1440 35"
//             stroke="#C9A24A"
//             strokeWidth="1.5"
//           />
//         </svg>

//         <div className="relative z-10 mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-12">
//           <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
//             {/* Left Brand Emblem + Heading & Subtitle */}
//             <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
//               {/* Gold Lotus Emblem */}
//               <div className="flex shrink-0 items-center justify-center">
//                 <svg
//                   viewBox="0 0 48 34"
//                   fill="none"
//                   className="h-10 w-14 text-[#E6C56A]"
//                 >
//                   <path
//                     d="M24 2C19 11 19 20 24 29C29 20 29 11 24 2Z"
//                     fill="currentColor"
//                   />
//                   <path
//                     d="M21 29C13 25 8 17 10 9C16 12 20 20 21 29Z"
//                     fill="currentColor"
//                     fillOpacity="0.8"
//                   />
//                   <path
//                     d="M27 29C35 25 40 17 38 9C32 12 28 20 27 29Z"
//                     fill="currentColor"
//                     fillOpacity="0.8"
//                   />
//                 </svg>
//               </div>

//               {/* Vertical Gold Divider */}
//               <span
//                 aria-hidden="true"
//                 className="hidden h-12 w-[1.5px] bg-[#C9A24A]/50 sm:block"
//               />

//               <div>
//                 <h2 className="font-serif text-2xl font-bold text-[#F8F4EA] sm:text-3xl">
//                   Explore Manodhya Residency
//                 </h2>
//                 <p className="mt-1 text-xs text-[#F8F4EA]/85 sm:text-sm">
//                   View the layout, check plot details and get in touch with the
//                   project team.
//                 </p>
//               </div>
//             </div>

//             {/* Right CTA Buttons */}
//             <div className="flex flex-wrap items-center justify-center gap-3.5">
//               <Link
//                 to="/explore-plots"
//                 className="inline-flex items-center gap-2.5 rounded-full border border-[#E6C56A] bg-gradient-to-r from-[#F9F1DF] via-[#EFE0BE] to-[#E5CE9C] px-6 py-3 text-sm font-semibold text-[#0B211C] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
//               >
//                 <Box className="h-4 w-4 text-[#8A6621]" />
//                 <span>Explore Plots</span>
//               </Link>

//               <Link
//                 to="/contact#book-site-visit"
//                 className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#0B211C]/60 px-6 py-3 text-sm font-semibold text-[#F8F4EA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E6C56A] hover:bg-[#18352C]"
//               >
//                 <Calendar className="h-4 w-4 text-[#E6C56A]" />
//                 <span>Book a Site Visit</span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }






import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../components/ui/ResponsiveImage';
import {
  Home,
  Box,
  Calendar,
  Flower2,
  Building2,
  Layers,
  MapPin,
  LayoutGrid,
  ShieldCheck,
  FileText,
  Mail,
  ArrowRight,
  Search,
  Handshake,
  Users,
} from 'lucide-react';

// Images
import heroEntranceImg from '../assets/about/manodhya-entrance-gate.webp';
import interactiveLaptopImg from '../assets/about/interactive-plot-laptop.webp';
import colony3dViewImg from '../assets/about/explore-layout-aerial.webp';
import directEnquiriesMobileImg from '../assets/about/direct-enquiries-mobile.webp';
import visionGreeneryImg from '../assets/about/green-areas.webp';

// Section 2: Project at a Glance
const GLANCE_CARDS = [
  {
    id: 'project',
    label: 'PROJECT',
    value: 'Manodhya Residency',
    note: null,
    icon: Flower2,
  },
  {
    id: 'developer',
    label: 'DEVELOPER',
    value: 'Developed under Nema Group',
    note: null,
    icon: Building2,
  },
  {
    id: 'project-type',
    label: 'PROJECT TYPE',
    value: 'Residential plotted-colony development',
    note: null,
    icon: Layers,
  },
  {
    id: 'location',
    label: 'LOCATION',
    value: 'Bhatera Road, Balaghat, Madhya Pradesh',
    note: '(exact address pending verification)',
    icon: MapPin,
  },
  {
    id: 'plot-inventory',
    label: 'PLOT INVENTORY',
    value: 'Approximate planning range supplied:',
    highlightValue: '100–200 plots.',
    note: 'Exact count and records are pending layout audit.',
    icon: LayoutGrid,
  },
  {
    id: 'approval-status',
    label: 'APPROVAL STATUS',
    value: 'Pending official-document verification.',
    note: "Do not publish 'TNCP Approved' as a confirmed claim until supporting records are checked.",
    icon: ShieldCheck,
  },
];

// Section 3: Explore with Clarity
const CLARITY_CARDS = [
  {
    id: 'interactive-exploration',
    title: 'Interactive Plot Exploration',
    description:
      'Explore the master plan and select a plot to review its confirmed details.',
    image: interactiveLaptopImg,
    icon: Box,
  },
  {
    id: '3d-colony-view',
    title: '3D Colony View',
    description:
      'Explore the colony through a browser-based 3D view integrated into the Explore Plots page, with an agreed fallback for devices that cannot use 3D.',
    image: colony3dViewImg,
    icon: Box,
  },
  {
    id: 'project-information',
    title: 'Project Information',
    description:
      'Review approved project information, verified location details and confirmed amenities.',
    image: heroEntranceImg,
    icon: FileText,
  },
  {
    id: 'direct-enquiries',
    title: 'Direct Enquiries',
    description:
      'Ask about a selected plot or request a site visit through the website.',
    image: directEnquiriesMobileImg,
    icon: Mail,
  },
];

// Section 4: Our Approach
const APPROACH_ITEMS = [
  {
    id: 'clarity',
    title: 'Clarity',
    description: 'Present project details in a way that is easy to understand.',
    icon: Search,
  },
  {
    id: 'transparency',
    title: 'Transparency',
    description:
      'Publish plot information, amenities and approval claims only after verification.',
    icon: Handshake,
  },
  {
    id: 'assistance',
    title: 'Assistance',
    description:
      'Provide a simple and direct way to connect with the project team for further information.',
    icon: Users,
  },
];

export default function AboutProject() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F4EA] text-[#37443D]">

      {/* ================================================================
          1. ABOUT HERO SECTION - FULL WIDTH BACKGROUND IMAGE
      ================================================================= */}

      <section className="relative isolate min-h-[400px] w-full overflow-hidden border-b border-[#C9A24A]/25 bg-[#F8F4EA] lg:min-h-[450px]">
        {/* Full Section Background Image */}
        <div className="absolute inset-0 z-0">
          <ResponsiveImage
            src={heroEntranceImg}
            alt="Manodhya Residency Grand Entrance"
            className="h-full w-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
          />

          {/* Desktop Gradient Overlay */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#F8F4EA] via-[#F8F4EA]/75 to-[#F8F4EA]/10 lg:block" />

          {/* Mobile and Tablet Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8F4EA]/95 via-[#F8F4EA]/85 to-[#F8F4EA]/35 lg:hidden" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 mx-auto flex min-h-[650px] max-w-[1400px] items-center px-0 py-16 sm:py-20 lg:min-h-[680px] lg:py-20">
          <div className="grid w-full grid-cols-1 items-center lg:grid-cols-12">

            {/* Left Content */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative z-10 px-4 py-10 sm:px-8 lg:col-span-6 lg:py-16 xl:pl-12"
            >

              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#37443D]"
              >
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 hover:text-[#0B211C]"
                >
                  <Home className="h-3.5 w-3.5 text-[#8A6621]" />
                  <span>Home</span>
                </Link>

                <span className="text-[#C9A24A]">/</span>

                <span className="font-semibold text-[#0B211C]">
                  About Project
                </span>
              </nav>

              {/* Eyebrow */}
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#C9A24A]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
                  ABOUT THE PROJECT
                </span>

                <span className="h-[1.5px] w-7 bg-[#C9A24A]" />
              </div>

              {/* Heading */}
              <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#0B211C] sm:text-5xl xl:text-[52px]">
                <span className="block">A Place to Plan Your</span>

                <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                  Next Chapter.
                </span>
              </h1>

              {/* Description */}
              {/* <p className="mt-5 max-w-[570px] text-sm leading-relaxed text-[#37443D] sm:text-[15.5px]">
                Manodhya Residency is a residential plotted-colony project
                developed under Nema Group in Balaghat, Madhya Pradesh. The
                project brings plot discovery and project enquiries together,
                helping prospective buyers explore the colony layout and connect
                with the project team for confirmed information.
              </p> */}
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
              . The
                project brings plot discovery and project enquiries together,
                helping prospective buyers explore the colony layout and connect
                with the project team for confirmed information.
            </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/explore-plots"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-6 py-3 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
                >
                  <Box className="h-4 w-4 text-[#E6C56A]" />
                  <span>Explore Plots</span>
                </Link>

                <Link
                  to="/contact#book-site-visit"
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24A] bg-[#FDFBF6]/90 px-6 py-3 text-sm font-semibold text-[#0B211C] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F3E9D2]"
                >
                  <Calendar className="h-4 w-4 text-[#8A6621]" />
                  <span>Book a Site Visit</span>
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ================================================================
          2. THE PROJECT AT A GLANCE
      ================================================================= */}

      {/* =====================================================================
          2. THE PROJECT AT A GLANCE (3 Columns × 2 Rows Horizontal Cards)
      ===================================================================== */}
      <section className="relative overflow-hidden border-b border-[#C9A24A]/25 bg-gradient-to-b from-[#FBF8F1] via-[#F8F4EA] to-[#EFEAD8] pt-14 pb-24 md:pt-20 md:pb-32">
        {/* Top-Left Sunlit Foliage Decoration */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 220"
          fill="none"
          className="pointer-events-none absolute -left-4 -top-4 z-0 w-44 opacity-80 sm:w-60"
        >
          <path
            d="M-10 10 C40 40, 95 75, 160 35"
            stroke="#6B8E3D"
            strokeWidth="2"
            strokeOpacity="0.45"
          />
          <path
            d="M25 25 C45 5, 80 15, 70 45 C45 45, 30 35, 25 25 Z"
            fill="#8DB654"
            fillOpacity="0.45"
          />
          <path
            d="M75 35 C100 15, 130 30, 115 58 C92 55, 80 45, 75 35 Z"
            fill="#A3C86D"
            fillOpacity="0.45"
          />
          <path
            d="M10 65 C35 50, 65 68, 48 98 C25 92, 15 78, 10 65 Z"
            fill="#769E42"
            fillOpacity="0.4"
          />
          <path
            d="M-5 110 C22 95, 48 115, 30 145 C10 138, 0 122, -5 110 Z"
            fill="#8DB654"
            fillOpacity="0.35"
          />
        </svg>

        {/* Top-Right Soft Blurred Botanical Shadow */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 220"
          fill="none"
          className="pointer-events-none absolute -right-6 -top-6 z-0 w-48 opacity-35 blur-[2px] sm:w-64"
        >
          <path
            d="M270 10 C210 45, 165 85, 110 50"
            stroke="#557235"
            strokeWidth="2.5"
          />
          <path
            d="M220 30 C195 10, 165 25, 175 55 C200 55, 215 40, 220 30 Z"
            fill="#6E8C49"
          />
          <path
            d="M170 50 C145 35, 120 50, 135 78 C155 75, 165 62, 170 50 Z"
            fill="#6E8C49"
          />
          <path
            d="M235 85 C210 70, 185 88, 200 118 C222 112, 230 98, 235 85 Z"
            fill="#557235"
          />
        </svg>

        {/* Bottom Landscaped Lawn & Garden Edge Banner */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 sm:h-36 md:h-44"
        > */}
          {/* <img
            src={visionGreeneryImg}
            alt=""
            className="h-full w-full object-cover object-bottom opacity-90"
          /> */}
          {/* Smooth Cream Top Fade so Cards Float Cleanly Above the Garden */}
          {/* <div className="absolute inset-0 bg-gradient-to-b from-[#F8F4EA] via-[#F8F4EA]/75 to-transparent" />
        </div> */}

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          {/* Section Header */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mx-auto max-w-3xl text-center"
          >
            {/* Eyebrow */}
            <div className="mb-3 flex items-center justify-center gap-3.5">
              <span className="h-[1.5px] w-10 bg-[#B68933] sm:w-12" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A6621] sm:text-[13px]">
                THE PROJECT AT A GLANCE
              </span>
              <span className="h-[1.5px] w-10 bg-[#B68933] sm:w-12" />
            </div>

            {/* Main Heading with Gold "Residency", Curved Gold Underline & Leaf Accent */}
            <h2 className="font-serif text-3xl font-bold tracking-tight text-[#0B211C] sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
              Discover Manodhya{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#C89B3C] via-[#B38228] to-[#966819] bg-clip-text text-transparent">
                  Residency
                </span>

                {/* Gold Two-Leaf Sprout Icon at Top-Right of "Residency" */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 28"
                  fill="none"
                  className="pointer-events-none absolute -right-6 -top-2.5 h-6 w-6 text-[#C9A24A] sm:-right-7 sm:-top-3 sm:h-7 sm:w-7"
                >
                  <path
                    d="M12 22 C12 11, 22 4, 30 4 C29 14, 22 22, 12 22 Z"
                    fill="currentColor"
                  />
                  <path
                    d="M10 20 C4 14, 5 6, 11 2 C15 8, 14 15, 10 20 Z"
                    fill="currentColor"
                    fillOpacity="0.75"
                  />
                </svg>

                {/* Subtle Curved Gold Underline Sweep */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 16"
                  fill="none"
                  className="pointer-events-none absolute -bottom-2 left-0 w-full text-[#C9A24A]"
                >
                  <path
                    d="M6 12 Q115 2 212 10"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Centered Description Paragraph */}
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#2A3730] sm:text-[15.5px]">
              Manodhya Residency is being presented as a residential
              plotted-colony development in Balaghat, Madhya Pradesh. The
              website is designed to make the project easier to explore through
              an interactive master plan, plot-specific information, project
              imagery and direct enquiry options.
            </p>
          </motion.div>

          {/* Six Information Cards (3 Columns × 2 Rows on Desktop, 2 on Tablet, 1 on Mobile) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6"
          >
            {GLANCE_CARDS.map((card) => {
              const CardIcon = card.icon;
              const isPlotInventory = card.id === 'plot-inventory';
              const isApprovalStatus = card.id === 'approval-status';

              return (
                <motion.div
                  key={card.id}
                  variants={fadeUp}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -6,
                          transition: { duration: 0.28, ease: 'easeOut' },
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  className="group relative flex items-center overflow-hidden rounded-[22px] border border-[#C9A24A]/55 bg-gradient-to-br from-[#FDFBF6] via-[#FAF6EC] to-[#F4EFE1] p-5 shadow-[0_10px_28px_-10px_rgba(11,33,28,0.12)] transition-colors duration-300 hover:border-[#B68933] hover:from-[#FFFDF9] hover:to-[#F7F1E1] hover:shadow-[0_20px_40px_-12px_rgba(11,33,28,0.2)] sm:p-6"
                >
                  {/* Decorative Layered Light-Green Curved Wave Shapes in Bottom-Right Corner */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 110"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 right-0 h-24 w-40 opacity-85 transition-transform duration-500 ease-out group-hover:scale-105"
                  >
                    <path
                      d="M35 110 C75 68, 125 52, 180 48 L180 110 Z"
                      fill="#DCE6C7"
                      fillOpacity="0.65"
                    />
                    <path
                      d="M75 110 C110 82, 145 72, 180 68 L180 110 Z"
                      fill="#C9D9AE"
                      fillOpacity="0.55"
                    />
                  </svg>

                  {/* Left Dark Forest-Green Square Icon Container */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#C9A24A]/45 bg-gradient-to-b from-[#173F25] to-[#0B2314] text-[#E6C56A] shadow-[0_6px_16px_rgba(11,33,28,0.25)] transition-transform duration-300 ease-out group-hover:scale-105 sm:h-16 sm:w-16">
                    <CardIcon className="h-7 w-7 stroke-[1.75] sm:h-8 sm:w-8" />
                  </div>

                  {/* Subtle Vertical Gold Divider Line */}
                  <div
                    aria-hidden="true"
                    className="relative z-10 mx-4 h-16 w-[1px] shrink-0 self-center bg-gradient-to-b from-transparent via-[#C9A24A]/65 to-transparent sm:mx-5 sm:h-20"
                  />

                  {/* Right Text Content Column */}
                  <div className="relative z-10 min-w-0 flex-1">
                    {/* Uppercase Gold Label */}
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A6F1A] sm:text-xs">
                      {card.label}
                    </p>

                    {/* Layout for Plot Inventory Card (With Gold Pill Highlight) */}
                    {isPlotInventory ? (
                      <div className="mt-1">
                        <p className="text-xs font-medium text-[#2A3730] sm:text-[13px]">
                          {card.value}
                        </p>

                        {card.highlightValue && (
                          <div className="my-1.5 inline-block rounded-full border border-[#C9A24A]/55 bg-gradient-to-r from-[#EAD093] via-[#DFBC6A] to-[#D4AC53] px-4 py-1 shadow-sm">
                            <strong className="font-serif text-base font-bold text-[#0B211C] sm:text-[18px]">
                              {card.highlightValue}
                            </strong>
                          </div>
                        )}

                        {card.note && (
                          <p className="text-[11.5px] leading-snug text-[#37443D]/95 sm:text-xs">
                            {card.note}
                          </p>
                        )}
                      </div>
                    ) : isApprovalStatus ? (
                      /* Layout for Approval Status Card */
                      <div className="mt-1">
                        <p className="font-serif text-[16px] font-bold leading-snug text-[#0B211C] sm:text-[18px]">
                          {card.value}
                        </p>
                        {card.note && (
                          <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#37443D]/95 sm:text-xs">
                            {card.note}
                          </p>
                        )}
                      </div>
                    ) : (
                      /* Standard Layout for Project, Developer, Project Type & Location Cards */
                      <div className="mt-1">
                        <p className="font-serif text-lg font-bold leading-snug text-[#0B211C] sm:text-[21px]">
                          {card.value}
                        </p>
                        {card.note && (
                          <p className="mt-1.5 text-xs leading-snug text-[#37443D]/95 sm:text-[12.5px]">
                            {card.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          3. EXPLORE WITH CLARITY
      ================================================================= */}

      <section className="relative border-b border-[#C9A24A]/20 bg-[#F4F2EA] py-14 md:py-20">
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
                EXPLORE WITH CLARITY
              </span>

              <span className="h-[1.5px] w-10 bg-[#C9A24A]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#0B211C] sm:text-4xl lg:text-[42px]">
              A Clearer Way to Explore the Project.
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
              The Manodhya Residency website is designed to give prospective
              buyers a useful starting point: explore the colony layout, select
              a plot to review the details available, browse approved project
              visuals and contact the project team with questions.
            </p>
          </motion.div>

          {/* Four Image Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CLARITY_CARDS.map((card) => {
              const CardIcon = card.icon;

              return (
                <motion.div
                  key={card.id}
                  variants={fadeUp}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#C9A24A]/35 bg-[#FDFBF6] shadow-[0_10px_28px_-8px_rgba(11,33,28,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-8px_rgba(11,33,28,0.16)]"
                >
                  {/* Card Image */}
                  <div className="h-44 w-full overflow-hidden bg-[#18352C] sm:h-48">
                    <ResponsiveImage
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 items-start gap-3 p-5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5E9CE]/80 text-[#8A6621]">
                      <CardIcon className="h-5 w-5 stroke-[1.75]" />
                    </div>

                    <div>
                      <h3 className="font-serif text-[17px] font-bold leading-snug text-[#0B211C]">
                        {card.title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#37443D]/95 sm:text-[13px]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Centered CTA */}
          {/* <div className="mt-10 text-center">
            <Link
              to="/explore-plots"
              className="group inline-flex items-center gap-3 rounded-full border border-[#C9A24A]/60 bg-[#073D2D] px-8 py-3.5 text-sm font-semibold text-[#F8F4EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B211C]"
            >
              <Box className="h-4 w-4 text-[#E6C56A]" />

              <span>Explore the Master Plan</span>

              <ArrowRight className="h-4 w-4 text-[#E6C56A] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div> */}
        </div>
      </section>

      {/* ================================================================
          4. OUR VISION + OUR APPROACH
      ================================================================= */}

      <section className="relative overflow-hidden bg-[#F8F4EA] pt-14 md:pt-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:divide-x lg:divide-[#C9A24A]/30 lg:gap-0">

            {/* LEFT COLUMN - OUR VISION */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="flex flex-col justify-between lg:col-span-6 lg:pr-12"
            >
              <div>
                <div className="mb-2.5 flex items-center gap-3">
                  <span className="h-[1.5px] w-8 bg-[#C9A24A]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
                    OUR VISION
                  </span>
                </div>

                <h2 className="font-serif text-3xl font-bold leading-[1.15] text-[#0B211C] sm:text-4xl">
                  <span className="block">Helping You Explore the</span>

                  <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                    Possibilities of Home.
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
                  Our vision for Manodhya Residency is to present a residential
                  plotted-colony project with clarity, accessible information
                  and a straightforward way for prospective buyers to explore
                  the layout and connect with the project team.
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
                  We aim to make project discovery easier by bringing the master
                  plan, confirmed plot information and enquiry options into one
                  clear digital experience.
                </p>
              </div>

              {/* Landscaped Greenery Visual */}
              <div className="relative -mx-4 mt-8 h-48 overflow-hidden rounded-t-2xl sm:mx-0 sm:h-56">
                <ResponsiveImage
                  src={visionGreeneryImg}
                  alt="Manodhya Residency Landscaped Green Surroundings"
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8F4EA] via-transparent to-transparent"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F8F4EA]/90"
                />
              </div>
            </motion.div>

            {/* RIGHT COLUMN - OUR APPROACH */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-6 lg:pl-12"
            >
              <div className="mb-2.5 flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-[#C9A24A]" />

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6621]">
                  OUR APPROACH
                </span>

                <span className="h-[1.5px] w-8 bg-[#C9A24A]" />
              </div>

              <h2 className="font-serif text-3xl font-bold leading-[1.15] text-[#0B211C] sm:text-4xl">
                <span className="block">Information That Helps You</span>

                <span className="mt-1 block bg-gradient-to-r from-[#8C621E] via-[#C9A24A] to-[#9B7026] bg-clip-text text-transparent">
                  Take the Next Step.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#37443D] sm:text-[15px]">
                Our approach is to help visitors understand the project, explore
                plot references and request the information they need through a
                clear and accessible website experience.
              </p>

              {/* Three Value Cards */}
              <div className="mt-6 space-y-3.5">
                {APPROACH_ITEMS.map((item) => {
                  const ItemIcon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-[#C9A24A]/30 bg-[#FDFBF6]/95 p-4 shadow-sm"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAECD7] text-[#0B211C]">
                        <ItemIcon className="h-5 w-5 stroke-[1.75]" />
                      </div>

                      <div>
                        <h3 className="font-serif text-base font-bold text-[#0B211C] sm:text-[17px]">
                          {item.title}
                        </h3>

                        <p className="mt-0.5 text-xs leading-relaxed text-[#37443D] sm:text-[13.5px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>  
        </div>
      </section>
    </main>
  );
}
