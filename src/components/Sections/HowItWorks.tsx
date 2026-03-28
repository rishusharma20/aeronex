"use client";

import React from 'react';
import { ArrowRight, Search, Watch, Brain, MessageSquare } from 'lucide-react';

const steps = [
  {
    id: "01",
    title: "Detection",
    desc: "Sensors detect hazardous gases and oxygen levels in the air.",
    icon: <Search size={32} />,
  },
  {
    id: "02",
    title: "Tracking",
    desc: "Wearables track worker biometrics like heart rate and SpO2.",
    icon: <Watch size={32} />,
  },
  {
    id: "03",
    title: "Analysis",
    desc: "Aeronex AI analyzes risk patterns in real-time.",
    icon: <Brain size={32} />,
  },
  {
    id: "04",
    title: "Action",
    desc: "Alerts are triggered instantly on device and dashboard.",
    icon: <MessageSquare size={32} />,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 px-6 overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
            Seamless <span className="text-neon-green">Protection Flow</span>
          </h2>
          <div className="w-24 h-1 bg-neon-green/50 rounded-full" />
        </div>

        <div className="relative flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-4">
          {/* Connecting Lines for Desktop */}
          <div className="absolute top-1/4 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block" />
          
          {steps.map((step, i) => (
            <div
              key={step.id}
              className="relative z-10 flex-1 flex flex-col items-center text-center group"
            >
              {/* Step Number */}
              <div className="absolute -top-12 text-6xl font-black text-white/5 group-hover:text-neon-green/10 transition-colors">
                {step.id}
              </div>
              
              {/* Icon Container */}
              <div className="w-24 h-24 rounded-full glass flex items-center justify-center text-neon-green mb-8 relative group-hover:scale-110 transition-transform cursor-pointer border-white/5 group-hover:neon-border-green">
                 {step.icon}
                 {/* Animated ring on hover */}
                 <div className="absolute inset-0 rounded-full border border-neon-green/30 animate-ping opacity-0 group-hover:opacity-100" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-white/40 leading-relaxed px-4">{step.desc}</p>
              
              {/* Arrow for Mobile/Tablet */}
              {i < steps.length - 1 && (
                <div className="mt-8 lg:hidden text-white/20">
                  <ArrowRight size={32} className="rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
