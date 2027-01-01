import React from 'react';
import { Play, Info, Star, Calendar, Sparkles } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';

export default function HeroBanner({
  featuredMovies,
  activeIndex,
  onSelectIndex,
  onWatchTrailer,
}) {
  const movie = featuredMovies[activeIndex];
  if (!movie) return null;

  const backdrop = getImageUrl(movie.backdrop_path, 'original');
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <section className="relative w-full min-h-[78vh] max-h-[820px] flex items-end overflow-hidden bg-zinc-950">
      {backdrop ? (
        <img
          src={backdrop}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover object-top scale-[1.02] transition-opacity duration-700"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/60 via-zinc-950 to-black" />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/25 to-black/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Lançamento em Destaque
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.05] drop-shadow-md">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-medium text-zinc-200">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              {rating}
            </span>
            {year && (
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <Calendar className="w-4 h-4 text-zinc-400" />
                {new Date(movie.release_date + 'T00:00:00').toLocaleDateString('pt-BR')}
              </span>
            )}
            <span className="px-2 py-0.5 rounded bg-white/15 text-xs font-semibold">
              HD • Trailer
            </span>
          </div>

          <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed line-clamp-3">
            {movie.overview || 'Sinopse indisponível para este título no momento.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-7">
            <button
              onClick={() => onWatchTrailer(movie)}
              className="inline-flex items-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-red-600/30 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" />
              Assistir Trailer
            </button>
            <button
              onClick={() => onWatchTrailer(movie)}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-5 py-3.5 rounded-xl border border-white/15 transition cursor-pointer"
            >
              <Info className="w-5 h-5" />
              Detalhes
            </button>
          </div>
        </div>

        {featuredMovies.length > 1 && (
          <div className="flex items-center gap-2 mt-10">
            {featuredMovies.slice(0, 6).map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onSelectIndex(idx)}
                aria-label={`Ver destaque ${item.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-10 bg-red-600'
                    : 'w-4 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
