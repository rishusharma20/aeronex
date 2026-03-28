"use client";

import React from 'react';
import { Activity, Droplets, Thermometer, Wind } from 'lucide-react';

const stats = [
  {
    label: "H2S Level",
    value: "3.7 ppm",
    icon: <Wind className="text-neon-green" />,
    color: "neon-green",
    progress: 37,
  },
  {
    label: "Oxygen Level",
    value: "19.3%",
    icon: <Droplets className="text-blue-400" />,
    color: "blue-400",
    progress: 85,
  },
  {
    label: "Heart Rate",
    value: "75 BPM",
    icon: <Activity className="text-neon-orange" />,
    color: "neon-orange",
    progress: 65,
  },
];

export default function StatusStrip() {
  return (
    <div className="relative z-20 container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="glass p-6 rounded-2xl flex flex-col gap-4 group hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                  {stat.icon}
                </div>
                <span className="text-sm font-bold text-white/50 tracking-wider uppercase">
                  {stat.label}
                </span>
              </div>
              <span className="text-2xl font-black text-white">{stat.value}</span>
            </div>
            
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className={`h-full bg-${stat.color} transition-all duration-1000 ease-out flex items-center relative`}
                style={{ width: `${stat.progress}%` }}
              >
                 <div className="absolute right-0 w-2 h-2 rounded-full bg-white animate-ping" />
              </div>
            </div>
            
            <div className="flex justify-between items-center">
                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Live Monitoring</span>
                <span className="text-[10px] text-neon-green font-bold">STABLE</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
