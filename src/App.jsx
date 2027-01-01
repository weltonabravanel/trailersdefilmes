import React, { useEffect, useState, useCallback } from 'react';
import { Flame, Loader2, Film } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';
import TrailerModal from './components/TrailerModal';
import {
  fetchHomeCatalog,
  searchMovies,
  hasValidCredentials,
  DEMO_MOVIES,
} from './services/tmdb';

export default function App() {
  const [catalog, setCatalog] = useState({
    nowPlaying: [],
    upcoming: [],
    popular: [],
    topRated: [],
    genres: [],
  });
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(hasValidCredentials());
  const [errorMsg, setErrorMsg] = useState('');

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    const valid = hasValidCredentials();
    setConfigured(valid);

    if (!valid) {
      setCatalog({
        nowPlaying: DEMO_MOVIES,
        upcoming: [],
        popular: [],
        topRated: [],
        genres: [],
      });
      setLoading(false);
      return;
    }

    try {
      const data = await fetchHomeCatalog();
      setCatalog(data);
      setActiveHeroIndex(0);
    } catch (err) {
      console.error(err);
      setErrorMsg('Não foi possível conectar à API do TMDB. Verifique TMDB_API_KEY ou TMDB_BEARER_TOKEN em src/services/tmdb.js.');
      setCatalog({
        nowPlaying: DEMO_MOVIES,
        upcoming: [],
        popular: [],
        topRated: [],
        genres: [],
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  useEffect(() => {
    const heroList = catalog.nowPlaying.slice(0, 6);
    if (heroList.length <= 1 || selectedMovie || searchQuery) return;
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % heroList.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [catalog.nowPlaying, selectedMovie, searchQuery]);

  useEffect(() => {
    if (!searchQuery.trim() || !configured) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const results = await searchMovies(searchQuery);
        setSearchResults(results);
      } catch (err) {
        console.error(err);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery, configured]);

  const filterByGenre = (list) => {
    if (!selectedGenre) return list;
    return list.filter((m) => m.genre_ids?.includes(selectedGenre));
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {loading ? (
          <div className="min-h-[80vh] flex flex-col items-center justify-center gap-3 text-zinc-400">
            <Loader2 className="w-10 h-10 animate-spin text-red-600" />
            <p className="text-sm font-medium">Carregando lançamentos mais recentes...</p>
          </div>
        ) : searchQuery.trim() ? (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
            <h2 className="text-2xl font-bold mb-6">
              Resultados para <span className="text-red-500">"{searchQuery}"</span>
            </h2>
            {searchResults.length > 0 ? (
              <MovieRow
                title="Encontrados"
                movies={searchResults}
                onSelectMovie={setSelectedMovie}
              />
            ) : (
              <div className="text-center py-20 text-zinc-500">
                <Film className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p>Nenhum filme encontrado para essa busca.</p>
              </div>
            )}
          </section>
        ) : (
          <>
            <HeroBanner
              featuredMovies={catalog.nowPlaying.slice(0, 6)}
              activeIndex={activeHeroIndex}
              onSelectIndex={setActiveHeroIndex}
              onWatchTrailer={setSelectedMovie}
            />

            {errorMsg && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-4 relative z-20">
                <div className="bg-red-500/15 border border-red-500/40 text-red-200 text-sm px-4 py-3 rounded-2xl">
                  {errorMsg}
                </div>
              </div>
            )}

            {catalog.genres.length > 0 && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-2 relative z-20">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
                  <button
                    onClick={() => setSelectedGenre(null)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold shrink-0 transition cursor-pointer ${
                      selectedGenre === null
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-zinc-900 border border-white/10 text-zinc-300 hover:bg-zinc-800'
                    }`}
                  >
                    Todos os Gêneros
                  </button>
                  {catalog.genres.slice(0, 12).map((genre) => (
                    <button
                      key={genre.id}
                      onClick={() => setSelectedGenre(genre.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold shrink-0 transition cursor-pointer ${
                        selectedGenre === genre.id
                          ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                          : 'bg-zinc-900 border border-white/10 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      {genre.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4 pb-16">
              <MovieRow
                title="Lançamentos Recentes em Destaque"
                subtitle="Filmes recém-chegados aos cinemas ordenados pela data de estreia"
                movies={filterByGenre(catalog.nowPlaying)}
                onSelectMovie={setSelectedMovie}
                isNewBadge
              />

              <MovieRow
                title="Em Breve nos Cinemas"
                subtitle="Fique por dentro das próximas estreias"
                movies={filterByGenre(catalog.upcoming)}
                onSelectMovie={setSelectedMovie}
              />

              <MovieRow
                title="Populares Agora"
                subtitle="Os títulos mais comentados do momento"
                movies={filterByGenre(catalog.popular)}
                onSelectMovie={setSelectedMovie}
              />

              <MovieRow
                title="Aclamados pela Crítica"
                subtitle="As maiores notas da comunidade"
                movies={filterByGenre(catalog.topRated)}
                onSelectMovie={setSelectedMovie}
              />
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-white/10 py-8 bg-zinc-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-red-500" />
            <strong className="text-zinc-300">CinePlay Trailers</strong> — Sua plataforma pessoal de trailers.
          </p>
          <p>Dados fornecidos pela API oficial do TMDB.</p>
        </div>
      </footer>

      <TrailerModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}
