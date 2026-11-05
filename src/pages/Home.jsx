import React from 'react';
import Hero from '../components/home/Hero';
import AboutIntroduction from '../components/home/AboutIntroduction';
import ExploreMasterPlan from '../components/home/ExploreMasterPlan';
import AmenitiesInfrastructure from '../components/home/AmenitiesInfrastructure';
import LocationConnectivity from '../components/home/LocationConnectivity';
import WhyManodhya from '../components/home/WhyManodhya';
import FaqAndFinalCta from '../components/home/FaqAndFinalCta';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntroduction />
      <ExploreMasterPlan/>
      <AmenitiesInfrastructure/>
      <LocationConnectivity/>
      <WhyManodhya/>
      <FaqAndFinalCta/>
    </>
  );
}