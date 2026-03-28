"use client";

import React from 'react';
import Navbar from '@/components/UI/Navbar';
import Hero from '@/components/UI/Hero';
import StatusStrip from '@/components/UI/StatusStrip';
import Problem from '@/components/Sections/Problem';
import Solution from '@/components/Sections/Solution';
import HowItWorks from '@/components/Sections/HowItWorks';
import AdvancedFeatures from '@/components/Sections/AdvancedFeatures';
import HardwareShowcase from '@/components/Sections/HardwareShowcase';
import UseCases from '@/components/Sections/UseCases';
import Impact from '@/components/Sections/Impact';
import CTA from '@/components/Sections/CTA';
import Footer from '@/components/UI/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Home() {
  useScrollReveal();

  return (
    <main className="relative min-h-screen grid-bg overflow-x-hidden">
      {/* Background radial gradient for depth */}
      <div className="fixed inset-0 bg-[#05070d] -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,159,0.05)_0%,transparent_70%)] -z-10 pointer-events-none" />
      
      <Navbar />
      
      <Hero />
      
      <StatusStrip />
      
      <Problem />
      
      <Solution />
      
      <HowItWorks />
      
      <AdvancedFeatures />
      
      <HardwareShowcase />
      
      <UseCases />
      
      <Impact />
      
      <CTA />
      
      <Footer />
    </main>
  );
}
