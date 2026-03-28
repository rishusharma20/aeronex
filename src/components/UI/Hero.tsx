"use client";

import React from 'react';
import Scene from '../Three/Scene';

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center pt-20">
      {/* Hero Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-green/30 bg-neon-green/10 text-neon-green text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
           <span className="w-2 h-2 rounded-full bg-neon-green" />
           Next-Gen Worker Safety
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none mb-6">
          Predict <span className="text-neon-green drop-shadow-[0_0_15px_rgba(0,255,159,0.5)]">Danger.</span><br />
          Protect <span className="text-white/40">Lives.</span>
        </h1>
        
        <h2 className="text-xl md:text-2xl font-medium text-white/80 mb-8 max-w-2xl">
          AI-Powered Sewer Worker Safety System
        </h2>
        
        <p className="text-lg text-white/50 max-w-xl mb-10 leading-relaxed">
          Aeronex uses advanced sensors, real-time monitoring, and machine learning to detect toxic gases, oxygen depletion, and worker health risks before accidents occur.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-10 py-4 bg-neon-green text-background font-black rounded-full text-lg neon-glow-green hover:scale-105 transition-transform">
            Request Demo
          </button>
          <button className="px-10 py-4 glass text-white font-bold rounded-full text-lg hover:bg-white/10 transition-all border border-white/20">
            See How It Works
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
         <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Scroll to Explore</span>
         <div className="w-[1px] h-12 bg-gradient-to-b from-neon-green to-transparent" />
      </div>
    </section>
  );
}
