import React from 'react';
import { Globe, Share2, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 border-t border-white/5 bg-[#05070d]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8 group cursor-pointer">
              <img src="/logo.jpg" alt="Aeronex" className="w-12 h-12 object-contain rounded-lg" />
              <span className="text-xl font-bold tracking-tighter text-white uppercase">AERONEX</span>
            </div>
            <p className="text-white/40 font-medium max-w-sm mb-10">
              Pioneering the future of industrial safety through AI, IoT, and advanced biometric monitoring. Protecting workers where it matters most.
            </p>
            <div className="flex gap-4">
               {[Globe, Share2, ExternalLink].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/50 hover:text-neon-green hover:border-neon-green/50 transition-all">
                    <Icon size={18} />
                 </a>
               ))}
            </div>
          </div>
          
          <div>
             <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Product</h4>
             <ul className="flex flex-col gap-4 text-white/40 font-medium">
                <li><a href="#" className="hover:text-neon-green transition-colors">Technology</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Hardware</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Software</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Safety Standards</a></li>
             </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Company</h4>
             <ul className="flex flex-col gap-4 text-white/40 font-medium">
                <li><a href="#" className="hover:text-neon-green transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-neon-green transition-colors">Privacy Policy</a></li>
             </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
             © 2026 AERONEX TECHNOLOGIES. ALL RIGHTS RESERVED.
           </p>
           <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
             MADE FOR THE FUTURE OF SAFETY.
           </p>
        </div>
      </div>
    </footer>
  );
}
