import React from 'react';
import { ShieldCheck, Truck, Clock, Award } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  setSelectedPumpId: (id: string | null) => void;
  onAdminClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setCurrentPage,
  setSelectedPumpId,
  onAdminClick
}) => {
  const handleNav = (page: string) => {
    setCurrentPage(page);
    setSelectedPumpId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer class="bg-[#111112] text-gray-400 font-['Plus_Jakarta_Sans'] text-xs border-t border-gray-900 pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 mb-12 border-b border-gray-800 text-gray-300">
          <div class="flex items-center gap-3">
            <ShieldCheck class="w-7 h-7 text-amber-500 shrink-0" />
            <div>
              <span class="block text-xs font-bold font-['Space_Grotesk'] uppercase text-white tracking-widest">2-Year Copper Coil Warranty</span>
              <span class="text-[10px] text-gray-500">Fully warrantied vacuum impregnated coils</span>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Truck class="w-7 h-7 text-blue-400 shrink-0" />
            <div>
              <span class="block text-xs font-bold font-['Space_Grotesk'] uppercase text-white tracking-widest">Pan-India Cargo Delivery</span>
              <span class="text-[10px] text-gray-400">Free transport logistics to major city hubs</span>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Clock class="w-7 h-7 text-green-400 shrink-0" />
            <div>
              <span class="block text-xs font-bold font-['Space_Grotesk'] uppercase text-white tracking-widest">24-Hr Technical Dispatch</span>
              <span class="text-[10px] text-gray-400">Immediate technical layout specifications support</span>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <Award class="w-7 h-7 text-purple-400 shrink-0" />
            <div>
              <span class="block text-xs font-bold font-['Space_Grotesk'] uppercase text-white tracking-widest">ISO 9001:2015 & BIS QA</span>
              <span class="text-[10px] text-gray-400">Strict industrial manufacturing controls</span>
            </div>
          </div>
        </div>

        {/* Links */}
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          <div class="md:col-span-4 flex flex-col justify-start">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-7 h-7 rounded bg-amber-600 flex items-center justify-center text-white font-bold leading-none">
                BK
              </div>
              <span class="text-[#f1f1f3] text-sm font-bold font-['Space_Grotesk'] uppercase tracking-widest">
                Bharat Kirloskar Pumps
              </span>
            </div>
            <p class="text-gray-500 font-medium leading-relaxed pr-4 text-[11px]">
              Bharat Kirloskar Pumps Priv. Ltd. is India’s foremost industrial engineering house specializing in high-discharge multi-stage borewell submersibles, openwell horizontal units, and heavy-duty dewatering systems. Engineered for farm feeders and municipal dewatering.
            </p>
            <div class="mt-4 flex gap-2">
              <span class="bg-gray-900 border border-gray-800 text-[10px] text-gray-400 px-2 py-0.5 rounded font-mono select-none">
                BEE 5-Star Certified
              </span>
              <span class="bg-gray-900 border border-gray-800 text-[10px] text-gray-400 px-2 py-0.5 rounded font-mono select-none">
                IS: 12225 Standard
              </span>
            </div>
          </div>

          <div class="md:col-span-2">
            <span class="block text-[10px] font-bold tracking-widest text-[#f5f5f7] uppercase mb-4 font-['Space_Grotesk']">
              Buyer Portal
            </span>
            <ul class="space-y-2">
              <li>
                <button onClick={() => handleNav('home')} class="hover:text-amber-500 cursor-pointer text-left transition-colors font-semibold">
                  Home & Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('catalog')} class="hover:text-amber-500 cursor-pointer text-left transition-colors font-semibold">
                  Pump Catalog Selection
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} class="hover:text-amber-500 cursor-pointer text-left transition-colors font-semibold">
                  Industrial Heritage (About)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} class="hover:text-amber-500 cursor-pointer text-left transition-colors font-semibold">
                  Request Quotation (Contact)
                </button>
              </li>
            </ul>
          </div>

          <div class="md:col-span-3">
            <span class="block text-[10px] font-bold tracking-widest text-[#f5f5f7] uppercase mb-4 font-['Space_Grotesk']">
              Indian Logistics & Offices
            </span>
            <ul class="space-y-2 text-gray-500 text-[11px] font-medium">
              <li>
                🏡 <strong class="text-gray-400">HQ / Plant:</strong> Survey No. 235, GIDC Industrial Estate, Rajkot, Gujarat - 360003
              </li>
              <li>
                📍 <strong class="text-gray-400">Coimbatore Hub:</strong> Avinashi Road, Civil Aerodrome Post, Coimbatore, Tamil Nadu - 641014
              </li>
              <li>
                📍 <strong class="text-gray-400">Pune Feeders:</strong> MIDC Industrial Area, Bhosari, Pune, Maharashtra - 411026
              </li>
              <li>
                📍 <strong class="text-gray-400">Ludhiana Hub:</strong> Focal Point Industrial Area Phase-V, Ludhiana, Punjab - 141010
              </li>
            </ul>
          </div>

          <div class="md:col-span-3">
            <span class="block text-[10px] font-bold tracking-widest text-[#f5f5f7] uppercase mb-4 font-['Space_Grotesk']">
              Immediate Support Hotline
            </span>
            <div class="bg-gray-905 p-4 rounded border border-gray-800">
              <span class="text-gray-500 block text-[10px] uppercase font-bold tracking-widest mb-1">Toll-Free Indian Advisory</span>
              <strong class="text-white text-base font-mono block mb-2">1800-419-5435</strong>
              <span class="text-gray-500 block text-[9px] font-semibold leading-relaxed">
                Direct integration with mechanical engineers for custom high-head lift drawings. Sat - Thu (8:00 AM - 7:00 PM IST)
              </span>
              <a 
                href="mailto:inquiry@bharatkirloskar.in" 
                class="text-amber-505 hover:underline mt-2 inline-block font-bold font-mono tracking-tight"
              >
                inquiry@bharatkirloskar.in
              </a>
            </div>
          </div>

        </div>

        {/* Lower copyright bar with SECURE admin portal gateway */}
        <div class="border-t border-gray-900 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="text-[10px] text-gray-600 font-medium">
            &copy; {new Date().getFullYear()} Bharat Kirloskar Pumps Private Ltd. All Rights Reserved. Engineered inside certified GIDC/MIDC casting foundries.
          </div>
          
          <div>
            <button
              onClick={onAdminClick}
              class="flex items-center gap-1.5 text-gray-600 hover:text-amber-500 font-bold border border-gray-850 px-3 py-1.5 rounded bg-gray-900/30 hover:bg-gray-900 transition-all cursor-pointer lowercase tracking-wide"
            >
              <span>🔒 supplier login / administration</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
