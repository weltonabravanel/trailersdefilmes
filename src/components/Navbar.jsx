import React, { useState, useEffect } from 'react';
import { Film, Search, X } from 'lucide-react';

export default function Navbar({ searchQuery, onSearchChange }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090b]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onSearchChange('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-105 transition">
            <Film className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <span className="font-extrabold text-lg tracking-tight text-white">
              Cine<span className="text-red-500">Play</span>
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-widest text-zinc-400 font-semibold -mt-0.5">
              Trailers HD
            </span>
          </div>
        </a>

        <div className="flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar filme ou lançamento..."
            className="w-full bg-white/10 hover:bg-white/15 focus:bg-zinc-900 border border-white/10 focus:border-red-500/60 rounded-full pl-10 pr-9 py-2 text-sm text-white placeholder-zinc-400 outline-none transition"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              aria-label="Limpar busca"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
