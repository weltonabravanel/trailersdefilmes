import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';

export default function MovieRow({ title, subtitle, movies, onSelectMovie, isNewBadge }) {
  const scrollRef = useRef(null);

  if (!movies || movies.length === 0) return null;

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const offset = direction === 'left' ? -600 : 600;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section className="relative group/row py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <span className="w-1 h-6 bg-red-600 rounded-full inline-block" />
            {title}
          </h2>
          {subtitle && <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 ml-3.5">{subtitle}</p>}
        </div>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            onClick={() => scroll('left')}
            className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition cursor-pointer"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto no-scrollbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2"
      >
        {movies.map((movie) => {
          const poster = getImageUrl(movie.poster_path, 'w500');
          const year = movie.release_date ? movie.release_date.slice(0, 4) : '';
          const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '—';

          return (
            <article
              key={movie.id}
              onClick={() => onSelectMovie(movie)}
              className="group relative shrink-0 w-[160px] sm:w-[190px] cursor-pointer"
            >
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group-hover:border-red-500/60 transition-all duration-300 group-hover:-translate-y-1.5 shadow-xl">
                {poster ? (
                  <img
                    src={poster}
                    alt={movie.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs text-zinc-500">
                    Sem pôster
                  </div>
                )}

                {isNewBadge && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-red-600 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                    Novo
                  </span>
                )}

                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm text-[11px] font-bold text-amber-400">
                  <Star className="w-3 h-3 fill-amber-400" />
                  {rating}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/50 transform scale-75 group-hover:scale-100 transition">
                    <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                  </div>
                </div>
              </div>

              <div className="mt-2.5 px-0.5">
                <h3 className="text-sm font-semibold text-zinc-100 truncate group-hover:text-red-400 transition">
                  {movie.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {year ? `Lançamento ${year}` : 'Data a confirmar'}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
