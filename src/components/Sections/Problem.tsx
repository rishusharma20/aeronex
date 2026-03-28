"use client";

import React from 'react';
import { AlertTriangle, Ghost, Clock } from 'lucide-react';

const problems = [
  {
    title: "Toxic Gas Exposure",
    stat: "+63%",
    description: "Increase in reported cases of hazardous gas exposure in urban sewer systems over the last decade.",
    icon: <Ghost className="text-neon-orange w-8 h-8" />,
  },
  {
    title: "Oxygen Drop Risk",
    stat: "2x",
    description: "Workers are twice as likely to encounter sudden oxygen depletion in confined underground spaces.",
    icon: <AlertTriangle className="text-neon-orange w-8 h-8" />,
  },
  {
    title: "Response Time",
    stat: "<3 min",
    description: "In critical gas leaks, every second counts. Current manual detection takes too long to trigger alerts.",
    icon: <Clock className="text-neon-orange w-8 h-8" />,
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative py-32 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
            The Hidden Danger <span className="text-neon-orange text-glow-orange">Beneath Our Cities</span>
          </h2>
          <div className="w-24 h-1 bg-neon-orange/50 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((prob, i) => (
            <div
              key={prob.title}
              className="glass p-8 rounded-3xl border-neon-orange/20 hover:border-neon-orange/50 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Radial glow background on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-orange/0 via-neon-orange/5 to-neon-orange/0 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
              
              <div className="relative z-10">
                <div className="mb-6 w-16 h-16 rounded-2xl bg-neon-orange/10 flex items-center justify-center border border-neon-orange/20 group-hover:scale-110 transition-transform">
                  {prob.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{prob.title}</h3>
                <div className="text-4xl font-black text-neon-orange mb-4">{prob.stat}</div>
                <p className="text-white/50 leading-relaxed font-medium">
                  {prob.description}
                </p>
              </div>
              
              {/* Bottom indicator */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-neon-orange/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
