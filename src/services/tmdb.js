// =========================================================================
// CONFIGURAÇÃO DA API DO TMDB (CONFIGURE AQUI DENTRO DO CÓDIGO)
// Obtenha gratuitamente em: https://www.themoviedb.org/settings/api
// =========================================================================

// LINHA 7 -> Cole sua Chave da API (v3) entre as aspas:
export const TMDB_API_KEY = 'a1d6fff5b5d75e160187d203bbabaccc';

// LINHA 10 -> OU cole seu Token de Acesso de Leitura (v4 Bearer) entre as aspas:
export const TMDB_BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMWQ2ZmZmNWI1ZDc1ZTE2MDE4N2QyMDNiYmFiYWNjYyIsIm5iZiI6MTU5NTM4OTgxMS45ODUsInN1YiI6IjVmMTdiNzczZGI5NTJkMDAzNTkwMDkwOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.win7TtO0hZ7aGAFVyvIbFxwI8kQutkRXFhb_Su0qh98';

// =========================================================================

const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE = 'https://image.tmdb.org/t/p';

export function hasValidCredentials() {
  const apiKey = TMDB_API_KEY.trim();
  const bearerToken = TMDB_BEARER_TOKEN.trim();
  return Boolean(
    (apiKey && !apiKey.includes('COLE_SUA_CHAVE')) ||
    (bearerToken && !bearerToken.includes('COLE_SEU_TOKEN') && bearerToken.length > 20)
  );
}

async function tmdbFetch(endpoint, params = {}) {
  const apiKey = TMDB_API_KEY.trim();
  const bearerToken = TMDB_BEARER_TOKEN.trim();
  const url = new URL(`${BASE_URL}${endpoint}`);

  url.searchParams.set('language', params.language || 'pt-BR');
  url.searchParams.set('region', 'BR');

  Object.entries(params).forEach(([key, value]) => {
    if (key !== 'language' && value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  const headers = {
    accept: 'application/json',
  };

  if (bearerToken && !bearerToken.includes('COLE_SEU_TOKEN')) {
    headers.Authorization = `Bearer ${bearerToken}`;
  } else if (apiKey && !apiKey.includes('COLE_SUA_CHAVE')) {
    url.searchParams.set('api_key', apiKey);
  } else {
    throw new Error('NO_API_KEY');
  }

  const res = await fetch(url.toString(), { headers });
  if (!res.ok) {
    throw new Error(`TMDB_ERROR_${res.status}`);
  }
  return res.json();
}

export async function fetchHomeCatalog() {
  const [nowPlaying, upcoming, popular, topRated, genresData] = await Promise.all([
    tmdbFetch('/movie/now_playing', { page: 1 }),
    tmdbFetch('/movie/upcoming', { page: 1 }),
    tmdbFetch('/movie/popular', { page: 1 }),
    tmdbFetch('/movie/top_rated', { page: 1 }),
    tmdbFetch('/genre/movie/list'),
  ]);

  const recentSorted = [...(nowPlaying.results || [])].sort(
    (a, b) => new Date(b.release_date || 0) - new Date(a.release_date || 0)
  );

  return {
    nowPlaying: recentSorted,
    upcoming: upcoming.results || [],
    popular: popular.results || [],
    topRated: topRated.results || [],
    genres: genresData.genres || [],
  };
}

export async function searchMovies(query) {
  if (!query.trim()) return [];
  const data = await tmdbFetch('/search/movie', { query, page: 1, include_adult: false });
  return data.results || [];
}

export async function fetchMovieDetails(movieId) {
  return tmdbFetch(`/movie/${movieId}`);
}

export async function fetchMovieTrailer(movieId) {
  const ptData = await tmdbFetch(`/movie/${movieId}/videos`, { language: 'pt-BR' });
  const pickBestVideo = (videos = []) => {
    const yt = videos.filter((v) => v.site === 'YouTube');
    return (
      yt.find((v) => v.type === 'Trailer' && v.official) ||
      yt.find((v) => v.type === 'Trailer') ||
      yt.find((v) => v.type === 'Teaser') ||
      yt[0] ||
      null
    );
  };

  let best = pickBestVideo(ptData.results);
  if (best) return { ...best, lang: 'pt-BR' };

  const enData = await tmdbFetch(`/movie/${movieId}/videos`, { language: 'en-US' });
  best = pickBestVideo(enData.results);
  if (best) return { ...best, lang: 'en-US' };

  return null;
}

export function getImageUrl(path, size = 'w500') {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}

export const DEMO_MOVIES = [
  {
    id: 550,
    title: 'Configure sua chave no arquivo src/services/tmdb.js',
    overview: 'Abra o arquivo src/services/tmdb.js no seu editor e preencha TMDB_API_KEY (linha 7) ou TMDB_BEARER_TOKEN (linha 10) para carregar todos os lançamentos reais dos cinemas.',
    release_date: '2027-01-01',
    vote_average: 9.2,
    genre_ids: [28, 878],
    backdrop_path: null,
    poster_path: null,
    demoTrailerKey: 'dQw4w9WgXcQ',
  },
];
