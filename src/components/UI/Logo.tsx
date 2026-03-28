"use client";

import React from 'react';

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 400 440" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <defs>
        <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ff9f" />
          <stop offset="100%" stopColor="#00d1ff" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Shield Shell */}
      <path 
        d="M200 20 L360 80 V220 C360 320 200 400 200 400 C200 400 40 320 40 220 V80 L200 20Z" 
        stroke="url(#shieldGradient)" 
        strokeWidth="12" 
        strokeLinejoin="round"
        filter="url(#glow)"
        style={{ opacity: 0.8 }}
      />
      
      {/* Internal "A" Structure */}
      <path 
        d="M200 120 L300 320 H260 L200 200 L140 320 H100 L200 120Z" 
        fill="url(#shieldGradient)" 
        style={{ opacity: 0.9 }}
      />
      
      {/* Top Droplet (O2) */}
      <circle cx="200" cy="80" r="35" fill="#00d1ff" fillOpacity="0.2" stroke="#00d1ff" strokeWidth="2" />
      <path d="M200 55 C200 55 180 85 180 95 C180 105 190 110 200 110 C210 110 220 105 220 95 C220 85 200 55 200 55Z" fill="#00d1ff" />
      <text x="200" y="102" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">O₂</text>

      {/* Left Icon Panel (Gas Mask Simplified) */}
      <circle cx="100" cy="180" r="45" fill="black" stroke="url(#shieldGradient)" strokeWidth="3" />
      <circle cx="100" cy="185" r="20" fill="#00ff9f" fillOpacity="0.3" />
      <circle cx="88" cy="175" r="10" fill="white" />
      <circle cx="112" cy="175" r="10" fill="white" />
      <path d="M90 200 L110 200 L100 215 Z" fill="white" />

      {/* Right Icon Panel (Activity) */}
      <circle cx="300" cy="180" r="45" fill="black" stroke="url(#shieldGradient)" strokeWidth="3" />
      <path 
        d="M275 180 H285 L290 160 L300 200 L310 170 L315 180 H325" 
        stroke="#00ff9f" 
        strokeWidth="5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* Connecting Lines (Circuit nodes) */}
      <circle cx="200" cy="200" r="8" fill="#00ff9f" filter="url(#glow)" />
      <circle cx="150" cy="250" r="5" fill="#00ff9f" />
      <circle cx="250" cy="250" r="5" fill="#00ff9f" />
      <circle cx="200" cy="350" r="10" fill="#00ff9f" filter="url(#glow)" />
    </svg>
  );
}
