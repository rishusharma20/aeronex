"use client";

import React from 'react';
import { Shield, Activity, Cpu, Bell, LayoutDashboard, Zap } from 'lucide-react';

const features = [
  {
    title: "Toxic Gas Detection",
    description: "Ultra-sensitive electrochemical sensors for H2S, CO, and Methane detection in real-time.",
    icon: Zap,
  },
  {
    title: "Oxygen Monitoring",
    description: "Continuous O2 depletion monitoring with redundant sensing arrays for maximum reliability.",
    icon: Shield,
  },
  {
    title: "Worker Health Tracking",
    description: "Integrated biometric sensors for SpO2, heart rate, and body temperature monitoring.",
    icon: Activity,
  },
  {
    title: "AI Risk Prediction",
    description: "ML models analyze historical and real-time data to predict gas build-up before it happens.",
    icon: Cpu,
  },
  {
    title: "Real-Time Alerts",
    description: "Instant haptic, visual, and audio alerts for workers and remote monitoring teams.",
    icon: Bell,
  },
  {
    title: "Remote Dashboard",
    description: "Centrally manage all teams and environments from a futuristic cloud interface.",
    icon: LayoutDashboard,
  },
];

export default function Solution() {
  return (
    <section id="solution" className="relative py-32 px-6 bg-white/[0.02]">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-3xl md:text-6xl font-black text-white mb-8 tracking-tighter">
            Introducing <span className="text-neon-green text-glow-green">Aeronex</span>
          </h2>
          <p className="text-xl text-white/60 leading-relaxed font-medium mb-12">
            A smart safety ecosystem combining advanced environmental sensing, wearable biometrics, and predictive analytics to create a protective shield around every worker.
          </p>
          <div className="w-32 h-[1px] bg-neon-green/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="glass p-10 rounded-[2rem] border-white/5 hover:border-neon-green/30 transition-all duration-500 group hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-neon-green/10 transition-colors">
                <feature.icon size={28} className="text-neon-green" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed font-medium">
                {feature.description}
              </p>
              
              <div className="mt-8 flex items-center gap-2 text-neon-green text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <span className="w-10 h-[1px] bg-neon-green" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
