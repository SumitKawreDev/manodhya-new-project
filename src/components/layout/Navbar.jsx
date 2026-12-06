import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import {
  ChevronDown,
  ChevronRight,
  Layers,
  Box,
  MapPin,
  Calendar,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';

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

const EXPLORE_PLOTS_ITEMS = [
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

const NAV_LINKS = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Explore Plots', to: '/explore-plots', hasDropdown: true },
  { label: 'About Project', to: '/about-project' },
  { label: 'Amenities', to: '/amenities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [logoIndex, setLogoIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownContainerRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  // Close menus on route or hash change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Subtle shadow elevation when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Cleanup hover timeout on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnterDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const handleMouseLeaveDropdown = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 140);
  };

  // Navigate and smooth-scroll to target section ID if present
  const scrollToElement = useCallback(
    (element) => {
      if (!element) return;
      if (window.__lenis) {
        window.__lenis.scrollTo(element, {
          offset: -112,
          immediate: Boolean(prefersReducedMotion),
        });
      } else {
        element.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [prefersReducedMotion]
  );

  const handleSectionNavigation = useCallback(
    (e, targetUrl) => {
      const [targetPath, targetHash] = targetUrl.split('#');
      setDropdownOpen(false);
      setMobileMenuOpen(false);

      if (targetHash && location.pathname === targetPath) {
        e.preventDefault();
        const element = document.getElementById(targetHash);
        if (element) scrollToElement(element);
        window.history.pushState(null, '', targetUrl);
      } else if (targetHash) {
        e.preventDefault();
        navigate(targetUrl);
        setTimeout(() => {
          const element = document.getElementById(targetHash);
          if (element) scrollToElement(element);
        }, 120);
      }
    },
    [location.pathname, navigate, scrollToElement]
  );

  const currentLogoSrc = LOGO_CANDIDATES[logoIndex];
  const isExplorePlotsActive = location.pathname.startsWith('/explore-plots');

  const dropdownAnimation = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.1 },
      }
    : {
        initial: { opacity: 0, y: 8, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 6, scale: 0.98 },
        transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 pointer-events-none">
      <div className="mx-auto max-w-[1320px] pointer-events-auto">
        {/* Main Rounded Frosted-Glass Navbar Bar */}
        <nav
          aria-label="Primary Navigation"
          className={`relative flex items-center justify-between px-4 sm:px-7 xl:px-9 h-[72px] sm:h-[82px] lg:h-[88px] rounded-[20px] sm:rounded-[24px] bg-white/85 backdrop-blur-xl border border-white/95 transition-all duration-300 ${
            isScrolled
              ? 'shadow-[0_14px_40px_-10px_rgba(11,33,28,0.16)] bg-white/92'
              : 'shadow-[0_10px_34px_-8px_rgba(11,33,28,0.12)]'
          }`}
        >
          {/* 1. Original Brand Logo (Far Left) */}
          <Link
            to="/"
            aria-label="Manodhya Residency — Go to Homepage"
            className="flex items-center shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold rounded-lg"
            onClick={(event) => {
              if (location.pathname === '/') {
                event.preventDefault();
                scrollToElement(document.getElementById('home-hero'));
              }
            }}
          >
            {currentLogoSrc ? (
              <ResponsiveImage
                src={currentLogoSrc}
                alt="Manodhya Residency"
                className="h-11 sm:h-13 lg:h-[58px] w-auto object-contain select-none"
                loading="eager"
                sizes="180px"
                srcSet={logoIndex === 0 ? LOGO_SRCSET : undefined}
                onError={() => {
                  if (logoIndex < LOGO_CANDIDATES.length - 1) {
                    setLogoIndex((prev) => prev + 1);
                  }
                }}
              />
            ) : (
              <ResponsiveImage
                src="/assets/optimized/manodhya-logo-8d6d879e.webp"
                alt="Manodhya Residency"
                className="h-11 sm:h-13 lg:h-[58px] w-auto object-contain"
                width={791}
                height={315}
                loading="eager"
                sizes="180px"
              />
            )}
          </Link>

          {/* 2. Desktop Navigation Links (Center) */}
          <ul className="hidden lg:flex items-center justify-center lg:gap-5 xl:gap-8 2xl:gap-9 m-0 p-0 list-none">
            {NAV_LINKS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li
                    key={item.label}
                    ref={dropdownContainerRef}
                    className="relative"
                    onMouseEnter={handleMouseEnterDropdown}
                    onMouseLeave={handleMouseLeaveDropdown}
                  >
                    <div className="flex items-center">
                      <button
                        type="button"
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                        aria-controls="explore-plots-dropdown"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            setDropdownOpen(true);
                          }
                        }}
                        className={`group relative inline-flex items-center gap-1.5 py-2 text-[14.5px] xl:text-[15.5px] font-sans font-medium tracking-[-0.01em] transition-colors duration-200 ${
                          isExplorePlotsActive
                            ? 'text-[#156136] font-semibold'
                            : 'text-[#12261E] hover:text-[#156136]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 stroke-[2.2] transition-transform duration-200 ${
                            dropdownOpen
                              ? 'rotate-180 text-[#156136]'
                              : 'text-[#2B3D35] group-hover:text-[#156136]'
                          }`}
                          aria-hidden="true"
                        />

                        {/* Active Short Green Underline */}
                        <span
                          className={`absolute bottom-0.5 left-0 h-[2px] w-full origin-left bg-[#156136] transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isExplorePlotsActive
                              ? 'scale-x-100'
                              : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Hover Bridge + Explore Plots Dropdown Panel */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          id="explore-plots-dropdown"
                          role="menu"
                          aria-label="Explore Plots Submenu"
                          {...dropdownAnimation}
                          className="absolute left-0 top-full pt-3.5 w-[290px] sm:w-[308px] z-50"
                        >
                          <div className="rounded-[20px] bg-white/95 backdrop-blur-xl border border-white shadow-[0_22px_48px_-12px_rgba(11,33,28,0.22)] overflow-hidden divide-y divide-[#EEF2EF]">
                            {EXPLORE_PLOTS_ITEMS.map((subItem) => {
                              const IconComponent = subItem.icon;
                              return (
                                <Link
                                  key={subItem.id}
                                  to={subItem.to}
                                  role="menuitem"
                                  onClick={(e) =>
                                    handleSectionNavigation(e, subItem.to)
                                  }
                                  className="group/row flex items-center justify-between px-5 py-4 bg-white/90 hover:bg-[#F4F9F6] transition-colors duration-200 focus-visible:bg-[#F4F9F6] focus-visible:outline-none"
                                >
                                  <div className="flex items-center gap-3.5">
                                    {/* Pale Green Circular Icon Badge */}
                                    <div className="w-11 h-11 rounded-full bg-[#EAF3EE] text-[#145334] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/row:scale-105 group-hover/row:bg-[#DCECE3]">
                                      <IconComponent
                                        className="w-5 h-5 stroke-[1.9]"
                                        aria-hidden="true"
                                      />
                                    </div>

                                    <div>
                                      <div className="text-[15px] font-sans font-semibold text-[#11231B] group-hover/row:text-[#145334] transition-colors">
                                        {subItem.title}
                                      </div>
                                      <div className="text-[12.5px] font-sans text-[#6B7872] mt-0.5 leading-snug">
                                        {subItem.subtitle}
                                      </div>
                                    </div>
                                  </div>

                                  <ChevronRight
                                    className="w-4 h-4 text-[#7A8781] group-hover/row:text-[#145334] group-hover/row:translate-x-0.5 transition-all duration-200 shrink-0"
                                    aria-hidden="true"
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.exact}
                    className={({ isActive }) =>
                      `group relative inline-flex items-center py-2 text-[14.5px] xl:text-[15.5px] font-sans tracking-[-0.01em] transition-colors duration-200 whitespace-nowrap ${
                        isActive
                          ? 'text-[#156136] font-semibold'
                          : 'text-[#12261E] font-medium hover:text-[#156136]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        <span
                          className={`absolute bottom-0.5 left-0 h-[2px] w-full origin-left bg-[#156136] transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive
                              ? 'scale-x-100'
                              : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* 3. Desktop "Book a Site Visit" CTA Button (Far Right) */}
          <div className="hidden md:flex items-center ml-auto mr-4 lg:ml-8 xl:ml-10 shrink-0">
            <Link
              to="/contact#book-site-visit"
              onClick={(e) =>
                handleSectionNavigation(e, '/contact#book-site-visit')
              }
              className="group inline-flex items-center gap-2.5 xl:gap-3 px-5 xl:px-6 py-3 xl:py-3.5 rounded-full bg-gradient-to-r from-[#11422A] via-[#165938] to-[#1D6B44] text-white font-sans font-semibold text-[14px] xl:text-[15px] tracking-[-0.01em] shadow-[0_8px_22px_-4px_rgba(17,66,42,0.45)] hover:shadow-[0_12px_28px_-4px_rgba(17,66,42,0.58)] hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap"
            >
              <Calendar
                className="w-[18px] h-[18px] text-white/95 shrink-0"
                aria-hidden="true"
              />
              <span>Book a Site Visit</span>
              <ArrowRight
                className="w-4 h-4 text-white/95 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* 4. Mobile & Tablet Menu Toggle Button */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#EAF3EE]/80 text-[#12261E] hover:bg-[#DCECE3] transition-colors duration-200"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* 5. Responsive Mobile & Tablet Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation-panel"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="lg:hidden mt-2.5 rounded-[22px] bg-white/95 backdrop-blur-xl border border-white shadow-[0_24px_48px_-12px_rgba(11,33,28,0.22)] overflow-hidden max-h-[calc(100vh-110px)] overflow-y-auto"
            >
              <div className="px-4 py-5 divide-y divide-[#EEF2EF]">
                <ul className="space-y-1 pb-4 m-0 p-0 list-none">
                  {NAV_LINKS.map((item) => {
                    if (item.hasDropdown) {
                      return (
                        <li key={item.label} className="rounded-xl overflow-hidden">
                          <button
                            type="button"
                            aria-expanded={mobileSubmenuOpen}
                            onClick={() => setMobileSubmenuOpen((prev) => !prev)}
                            className={`w-full flex items-center justify-between px-4 py-3.5 text-left text-[15.5px] font-sans rounded-xl transition-colors ${
                              isExplorePlotsActive
                                ? 'bg-[#EAF3EE] text-[#156136] font-semibold'
                                : 'text-[#12261E] font-medium hover:bg-[#F4F9F6]'
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className={`w-5 h-5 transition-transform duration-200 ${
                                mobileSubmenuOpen ? 'rotate-180 text-[#156136]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileSubmenuOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden bg-[#F8FBF9] rounded-xl mt-1 border border-[#E6EFEA]"
                              >
                                <div className="divide-y divide-[#E9F0EC]">
                                  {EXPLORE_PLOTS_ITEMS.map((subItem) => {
                                    const IconComponent = subItem.icon;
                                    return (
                                      <Link
                                        key={subItem.id}
                                        to={subItem.to}
                                        onClick={(e) =>
                                          handleSectionNavigation(e, subItem.to)
                                        }
                                        className="flex items-center justify-between px-4 py-3.5 hover:bg-[#EDF6F0] transition-colors"
                                      >
                                        <div className="flex items-center gap-3">
                                          <div className="w-10 h-10 rounded-full bg-[#E3F0E8] text-[#145334] flex items-center justify-center shrink-0">
                                            <IconComponent
                                              className="w-4 h-4"
                                              aria-hidden="true"
                                            />
                                          </div>
                                          <div>
                                            <div className="text-[14.5px] font-semibold text-[#11231B]">
                                              {subItem.title}
                                            </div>
                                            <div className="text-[12px] text-[#6B7872]">
                                              {subItem.subtitle}
                                            </div>
                                          </div>
                                        </div>
                                        <ChevronRight
                                          className="w-4 h-4 text-[#7A8781]"
                                          aria-hidden="true"
                                        />
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }

                    return (
                      <li key={item.label}>
                        <NavLink
                          to={item.to}
                          end={item.exact}
                          onClick={() => setMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-4 py-3.5 rounded-xl text-[15.5px] font-sans transition-colors ${
                              isActive
                                ? 'bg-[#EAF3EE] text-[#156136] font-semibold'
                                : 'text-[#12261E] font-medium hover:bg-[#F4F9F6]'
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span>{item.label}</span>
                              {isActive && (
                                <span
                                  className="w-2 h-2 rounded-full bg-[#156136]"
                                  aria-hidden="true"
                                />
                              )}
                            </>
                          )}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>

                {/* Mobile Site Visit CTA */}
                <div className="md:hidden pt-5">
                  <Link
                    to="/contact#book-site-visit"
                    onClick={(e) =>
                      handleSectionNavigation(e, '/contact#book-site-visit')
                    }
                    className="group flex w-full items-center justify-center gap-3 px-5 py-5 rounded-full bg-gradient-to-r from-[#11422A] via-[#165938] to-[#1D6B44] text-white font-sans font-semibold text-[15px] shadow-[0_8px_22px_-4px_rgba(17,66,42,0.45)] hover:brightness-105 transition-all duration-200"
                  >
                    <Calendar className="w-5 h-5 shrink-0" />
                    <span>Book a Site Visit</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}