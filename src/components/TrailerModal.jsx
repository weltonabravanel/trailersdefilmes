import React, { useEffect, useState } from 'react';
import { X, Star, Calendar, Clock, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import { fetchMovieDetails, fetchMovieTrailer, getImageUrl, hasValidCredentials } from '../services/tmdb';

export default function TrailerModal({ movie, onClose }) {
  const [trailer, setTrailer] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movie) return;
    let active = true;

    const load = async () => {
      setLoading(true);
      setTrailer(null);
      setDetails(null);

      if (movie.demoTrailerKey && !hasValidCredentials()) {
        setTrailer({ key: movie.demoTrailerKey, name: 'Vídeo de Demonstração', lang: 'pt-BR' });
        setLoading(false);
        return;
      }

      try {
        const [videoData, detailData] = await Promise.all([
          fetchMovieTrailer(movie.id),
          fetchMovieDetails(movie.id),
        ]);
        if (!active) return;
        setTrailer(videoData);
        setDetails(detailData);
      } catch (err) {
        console.error('Erro ao carregar trailer:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      active = false;
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [movie, onClose]);

  if (!movie) return null;

  const backdrop = getImageUrl(movie.backdrop_path, 'w1280');
  const runtime = details?.runtime ? `${details.runtime} min` : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center border border-white/15 transition cursor-pointer"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full aspect-video bg-black shrink-0">
          {loading ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-zinc-400">
              <Loader2 className="w-9 h-9 animate-spin text-red-500" />
              <span className="text-sm font-medium">Buscando trailer oficial...</span>
            </div>
          ) : trailer?.key ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0&modestbranding=1`}
              title={trailer.name || movie.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center text-center p-6">
              {backdrop && (
                <img
                  src={backdrop}
                  alt={movie.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-25"
                />
              )}
              <div className="relative z-10 flex flex-col items-center gap-2 max-w-md">
                <AlertCircle className="w-10 h-10 text-amber-400" />
                <h4 className="text-lg font-bold text-white">Trailer indisponível no TMDB</h4>
                <p className="text-sm text-zinc-300">
                  Este filme ainda não possui um trailer cadastrado no YouTube via TMDB.
                </p>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                    movie.title + ' trailer oficial'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition"
                >
                  Buscar no YouTube
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black text-white">{movie.title}</h3>
              {trailer && (
                <p className="text-xs text-red-400 font-semibold mt-1">
                  Reproduzindo: {trailer.name} ({trailer.lang === 'pt-BR' ? 'Português' : 'Original'})
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-zinc-300">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {rating}
              </span>
              {movie.release_date && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(movie.release_date + 'T00:00:00').toLocaleDateString('pt-BR')}
                </span>
              )}
              {runtime && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10">
                  <Clock className="w-3.5 h-3.5" />
                  {runtime}
                </span>
              )}
            </div>
          </div>

          {details?.genres?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {details.genres.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-zinc-900 border border-white/10 text-zinc-300"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <p className="text-sm text-zinc-300 leading-relaxed">
            {movie.overview || 'Sinopse não disponível em português para este título.'}
          </p>
        </div>
      </div>
    </div>
  );
}
