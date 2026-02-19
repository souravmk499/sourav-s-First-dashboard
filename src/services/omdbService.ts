import { Movie, MovieSearchResponse, MovieSearchResult } from '@/types/movie';

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY || '607c9fed';
const OMDB_BASE_URL = 'http://www.omdbapi.com';

// Popular movie IDs for initial display
const POPULAR_MOVIE_IDS = [
  'tt3896198', // Guardians of the Galaxy Vol. 2
  'tt4154756', // Avengers: Infinity War
  'tt4154796', // Avengers: Endgame
  'tt0816692', // Interstellar
  'tt1375666', // Inception
  'tt0468569', // The Dark Knight
  'tt0111161', // The Shawshank Redemption
  'tt0068646', // The Godfather
  'tt0109830', // Forrest Gump
  'tt0133093', // The Matrix
];

// Search movies by title
export const searchMovies = async (searchTerm: string, page: number = 1): Promise<MovieSearchResult[]> => {
  try {
    const response = await fetch(
      `${OMDB_BASE_URL}/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(searchTerm)}&page=${page}&type=movie`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch movies');
    }

    const data: MovieSearchResponse = await response.json();

    if (data.Response === 'False' || data.Error) {
      return [];
    }

    return data.Search || [];
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

// Get movie by IMDB ID
export const getMovieById = async (imdbId: string): Promise<Movie | null> => {
  try {
    const response = await fetch(
      `${OMDB_BASE_URL}/?apikey=${OMDB_API_KEY}&i=${imdbId}&plot=full`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch movie details');
    }

    const data: Movie = await response.json();

    if (data.Response === 'False') {
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error fetching movie:', error);
    return null;
  }
};

// Get multiple movies by their IMDB IDs
export const getMoviesByIds = async (imdbIds: string[]): Promise<Movie[]> => {
  try {
    const promises = imdbIds.map((id) => getMovieById(id));
    const results = await Promise.all(promises);
    return results.filter((movie): movie is Movie => movie !== null);
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
};

// Get popular movies (using predefined IDs)
export const getPopularMovies = async (): Promise<Movie[]> => {
  return getMoviesByIds(POPULAR_MOVIE_IDS);
};

// Get movies by genre (search with genre keyword)
export const getMoviesByGenre = async (genre: string): Promise<MovieSearchResult[]> => {
  try {
    const response = await fetch(
      `${OMDB_BASE_URL}/?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(genre)}&type=movie`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch movies by genre');
    }

    const data: MovieSearchResponse = await response.json();

    if (data.Response === 'False' || data.Error) {
      return [];
    }

    return data.Search || [];
  } catch (error) {
    console.error('Error fetching movies by genre:', error);
    return [];
  }
};
