import React, { useState } from 'react';
import { Search, Menu, X, ArrowRight, Shield, Award } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setSelectedPumpId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAdminClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  setSelectedPumpId,
  searchQuery,
  setSearchQuery,
  onAdminClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: string) => {
    setCurrentPage(page);
    setSelectedPumpId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 gap-4">
          
          <div class="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => handleNav('home')}>
            <div class="w-9 h-9 rounded bg-amber-600 flex items-center justify-center text-white font-bold tracking-tight">
              BK
            </div>
            <div>
              <span class="block font-bold text-sm tracking-tight text-[#1c1c1e] font-['Space_Grotesk'] uppercase leading-none">
                Bharat Kirloskar
              </span>
              <span class="text-[10px] text-gray-500 font-semibold tracking-wider font-['Plus_Jakarta_Sans'] uppercase">
                Pumps Private Ltd.
              </span>
            </div>
          </div>

          <div class="hidden md:flex items-center relative max-w-md w-full px-2">
            <Search class="w-4 h-4 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search horsepower, phase, category, application..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentPage !== 'catalog' && currentPage !== 'home') {
                  setCurrentPage('catalog');
                }
              }}
              class="w-full text-xs bg-gray-50 border border-gray-200 rounded-full pl-9 pr-4 py-2 focus:bg-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                class="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          <nav class="hidden sm:flex items-center gap-6 text-xs font-semibold text-gray-600 font-['Plus_Jakarta_Sans'] uppercase tracking-wider shrink-0">
            <button
              onClick={() => handleNav('home')}
              class={`hover:text-amber-600 transition-colors py-1 cursor-pointer ${currentPage === 'home' ? 'text-amber-600 border-b-2 border-amber-500 font-black' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav('catalog')}
              class={`hover:text-amber-600 transition-colors py-1 cursor-pointer ${currentPage === 'catalog' ? 'text-amber-600 border-b-2 border-amber-500 font-black' : ''}`}
            >
              Pumps Catalog
            </button>
            <button
              onClick={() => handleNav('about')}
              class={`hover:text-amber-600 transition-colors py-1 cursor-pointer ${currentPage === 'about' ? 'text-amber-600 border-b-2 border-amber-500 font-black' : ''}`}
            >
              About Brand
            </button>
            <button
              onClick={() => handleNav('contact')}
              class={`hover:text-amber-600 transition-colors py-1 cursor-pointer ${currentPage === 'contact' ? 'text-amber-600 border-b-2 border-amber-500 font-black' : ''}`}
            >
              Submit Inquiry
            </button>
          </nav>

          <div class="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleNav('contact')}
              class="hidden lg:flex items-center gap-1 bg-[#1c1c1e] text-white text-xs font-bold font-['Space_Grotesk'] uppercase tracking-wider py-2 px-4 rounded hover:bg-amber-600 transition-colors cursor-pointer"
            >
              Get Free Quote
              <ArrowRight class="w-3.5 h-3.5 text-amber-400" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              class="sm:hidden p-1.5 text-gray-600 hover:text-[#1c1c1e] transition-colors rounded hover:bg-gray-50 focus:outline-none"
            >
              {mobileMenuOpen ? <X class="w-5 h-5" /> : <Menu class="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {mobileMenuOpen && (
        <div class="sm:hidden bg-white border-b border-gray-100 py-3 shadow-lg px-4 flex flex-col gap-3 font-['Plus_Jakarta_Sans'] uppercase tracking-wider text-xs">
          
          <div class="relative w-full mb-2">
            <Search class="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentPage !== 'catalog') {
                  setCurrentPage('catalog');
                }
              }}
              class="w-full text-xs bg-gray-50 border border-gray-200 rounded-md pl-9 pr-4 py-2 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          <button
            onClick={() => handleNav('home')}
            class={`text-left py-2 font-bold ${currentPage === 'home' ? 'text-amber-600' : 'text-gray-600'}`}
          >
            Home / Overview
          </button>
          <button
            onClick={() => handleNav('catalog')}
            class={`text-left py-2 font-bold ${currentPage === 'catalog' ? 'text-amber-600' : 'text-gray-600'}`}
          >
            Pumps Catalog & Specs
          </button>
          <button
            onClick={() => handleNav('about')}
            class={`text-left py-2 font-bold ${currentPage === 'about' ? 'text-amber-600' : 'text-gray-600'}`}
          >
            About Company
          </button>
          <button
            onClick={() => handleNav('contact')}
            class={`text-left py-2 font-bold ${currentPage === 'contact' ? 'text-amber-600' : 'text-gray-600'}`}
          >
            Submit Inquiry
          </button>

          <button
            onClick={onAdminClick}
            class="text-left py-2 text-gray-400 font-bold border-t border-gray-50 flex items-center gap-1 hover:text-amber-600 mt-2 lowercase"
          >
            🔑 supplier console
          </button>
        </div>
      )}
    </header>
  );
};
