"use client";

import React, { useEffect, useState } from 'react';

const stats = [
  { label: "Fatalities Reduced", value: 94, suffix: "%" },
  { label: "Emergency Response", value: 3.5, suffix: "x Faster" },
  { label: "Predictive Lead Time", value: 12, suffix: " min" },
  { label: "Smart Cities Joined", value: 50, suffix: "+" },
];

export default function Impact() {
  return (
    <section className="relative py-32 px-6 bg-neon-green/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <div className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
                <Counter end={stat.value} />
                <span className="text-neon-green">{stat.suffix}</span>
              </div>
              <p className="text-white/40 font-bold uppercase tracking-widest text-xs max-w-[120px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ end }: { end: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const duration = 2000;
        const increment = end / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [end]);

    return <span>{count}</span>;
}
