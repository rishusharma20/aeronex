"use client";

import React from 'react';
import Image from 'next/image';

const cases = [
  {
    title: "Municipal Sewer Maintenance",
    image: "/sewer.png",
    desc: "Protecting city workers from toxic build-ups in underground infrastructure.",
  },
  {
    title: "Mining Industry",
    image: "/mining.png",
    desc: "Real-time monitoring for deep-earth operations and confined space safety.",
  },
  {
    title: "Oil & Gas Refineries",
    image: "/oil.png",
    desc: "Hazardous leak detection and worker health tracking in high-risk zones.",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="relative py-32 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
            Global <span className="text-neon-green">Applications</span>
          </h2>
          <div className="w-24 h-1 bg-neon-green/50 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((useCase, i) => (
            <div
              key={useCase.title}
              className="group relative h-[500px] rounded-[2rem] overflow-hidden border border-white/5 cursor-pointer shadow-2xl"
            >
              <Image
                src={useCase.image}
                alt={useCase.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/40 to-transparent" />
              
              <div className="absolute bottom-10 left-10 right-10 z-10">
                <h3 className="text-2xl font-black text-white mb-4 leading-tight">
                  {useCase.title}
                </h3>
                <p className="text-white/60 font-medium mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  {useCase.desc}
                </p>
                <div className="w-12 h-12 rounded-full glass border-neon-green/30 flex items-center justify-center text-neon-green group-hover:bg-neon-green group-hover:text-background transition-colors duration-500">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
