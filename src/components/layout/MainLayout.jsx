import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import GlobalCTA from '../sections/GlobalCTA';

const CTA_ROUTES = new Set([
  '/',
  '/explore-plots',
  '/about-project',
  '/amenities',
  '/gallery',
  '/location',
]);

export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite text-brand-text selection:bg-brand-champagne selection:text-brand-forest">
      {/* Accessible skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-forest focus:text-brand-champagne focus:rounded-brand focus:shadow-elevated"
      >
        Skip to main content
      </a>

      {/* Navbar will be integrated here in the next task */}
        <Navbar/>
      <main id="main-content" className="flex-1 flex flex-col w-full">
        <Outlet />
      </main>
      {CTA_ROUTES.has(pathname) && <GlobalCTA />}
      <Footer />
      {/* Footer will be integrated here in the subsequent task */}
    </div>
  );
}