"use client";

import React from 'react';
import Scene from '../Three/Scene';

const labels = [
  { title: "Environmental Sensors", desc: "H2S, O2, Methane, and CO sensing module.", pos: "top-10 left-10" },
  { title: "Biometric Array", desc: "SpO2 and Heart Rate tracking sensors.", pos: "bottom-20 right-10" },
  { title: "Communication Unit", desc: "Real-time satellite and 5G sync.", pos: "top-40 right-20" },
];

export default function HardwareShowcase() {
  return (
    <section id="hardware" className="relative py-32 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
            Smart <span className="text-neon-green">Hardware</span>
          </h2>
          <p className="text-white/40 font-medium max-w-xl">
            A rugged, industrial-grade safety hub packed with advanced sensors and edge-AI processing.
          </p>
          <div className="w-24 h-1 bg-neon-green/50 rounded-full mt-6" />
        </div>

        <div className="relative h-[600px] w-full glass rounded-[3rem] p-12 flex items-center justify-center">
            {/* Reusing the Scene component for a static look */}
            <div className="absolute inset-0 pointer-events-none opacity-50">
               <Scene />
            </div>

            {/* Floating Labels */}
            <div className="absolute inset-0 z-10 p-10 pointer-events-none">
                {labels.map((label, i) => (
                    <div key={i} className={`absolute ${label.pos} max-w-[200px] pointer-events-auto group`}>
                        <div className="w-4 h-4 rounded-full bg-neon-green neon-glow-green mb-4 animate-bounce" />
                        <div className="glass p-4 rounded-xl border-white/10 group-hover:neon-border-green transition-all">
                            <h4 className="text-white font-bold text-sm mb-2 uppercase tracking-widest">{label.title}</h4>
                            <p className="text-white/40 text-xs leading-relaxed">{label.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="relative z-20 text-center pointer-events-none">
                <span className="text-[10px] text-white/20 font-black uppercase tracking-[1em]">360° VIEW</span>
                <p className="text-white/40 text-xs mt-4">Drag to rotate and explore the Aeronex Hub</p>
            </div>
        </div>
      </div>
    </section>
  );
}
