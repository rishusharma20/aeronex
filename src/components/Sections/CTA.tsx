"use client";

import React from 'react';

export default function CTA() {
  return (
    <section className="relative py-40 px-6 overflow-hidden">
      {/* Background Animated Gradient */}
      <div className="absolute inset-0 bg-neon-green/10 animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-neon-green/20 blur-[150px] rounded-full" />

      <div className="container mx-auto relative z-10 text-center">
        <h2 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter leading-none">
          MAKE SEWER WORK<br />
          <span className="text-neon-green">SAFER TODAY.</span>
        </h2>
        
        <p className="text-xl text-white/60 font-medium mb-12 max-w-2xl mx-auto">
          Join the revolution in industrial safety. Deploy Aeronex and protect your most valuable assets—your people.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
           <button className="px-12 py-5 bg-neon-green text-background font-black rounded-full text-xl neon-glow-green hover:scale-105 transition-transform">
             Request Free Demo
           </button>
           <button className="px-12 py-5 glass text-white font-bold rounded-full text-xl hover:bg-white/10 transition-all border border-white/20">
             Contact Sales
           </button>
        </div>
      </div>
    </section>
  );
}
