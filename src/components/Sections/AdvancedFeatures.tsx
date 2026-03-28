"use client";

import React from 'react';
import { Smartphone, BellRing, Cpu, Wind, Activity, Zap } from 'lucide-react';

const advancedFeatures = [
  {
    title: "Real-Time Gas Monitoring",
    subtitle: "H2S, Methane, CO",
    desc: "Industrial-grade sensors with 0.1ppm precision and instant response time.",
    stats: "0.1ppm Accuracy",
    icon: <Wind />,
  },
  {
    title: "Oxygen Detection",
    subtitle: "Redundant Arrays",
    desc: "Dual-sensor logic prevents false positives and ensures O2 levels are tracked 24/7.",
    stats: "Dual-Sensor Logic",
    icon: <Zap />,
  },
  {
    title: "Biometric Monitoring",
    subtitle: "SpO2 & Heart Rate",
    desc: "Continuous health tracking through wearable pulse oximetry and ECG sensors.",
    stats: "99% Metric Accuracy",
    icon: <Activity />,
  },
  {
    title: "AI Prediction Engine",
    subtitle: "Edge Computing",
    desc: "On-device ML models predict atmospheric shifts before they become dangerous.",
    stats: "ML on the Edge",
    icon: <Cpu />,
  },
  {
    title: "Emergency Alerts",
    subtitle: "Multi-Channel",
    desc: "110dB buzzer, high-intensity LEDs, and instant mobile push notifications.",
    stats: "<500ms Trigger",
    icon: <BellRing />,
  },
  {
    title: "Remote Dashboard",
    subtitle: "Fleet Management",
    desc: "Manage 100+ workers and units simultaneously from any device, anywhere.",
    stats: "Real-Time Sync",
    icon: <Smartphone />,
  },
];

export default function AdvancedFeatures() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center mb-24">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
            Enterprise <span className="text-neon-green">Feature Stack</span>
          </h2>
          <div className="w-24 h-1 bg-neon-green/50 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advancedFeatures.map((feature, i) => (
            <div
              key={feature.title}
              className="glass p-8 rounded-3xl border-white/5 hover:neon-border-green transition-all duration-500 flex flex-col group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-neon-green mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{feature.title}</h3>
              <p className="text-neon-green/60 text-xs font-bold uppercase tracking-widest mb-4">
                {feature.subtitle}
              </p>
              
              <p className="text-white/40 leading-relaxed font-medium mb-8">
                {feature.desc}
              </p>
              
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-white/30 font-black uppercase tracking-[0.2em]">
                  {feature.stats}
                </span>
                <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
