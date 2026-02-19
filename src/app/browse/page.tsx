'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Movie } from '@/types/movie';
import { getPopularMovies, searchMovies, getMovieById } from '@/services/omdbService';
import MovieGrid from '@/components/MovieGrid';

export default function BrowsePage() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading, user, logout } = useAuth();
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [isLoadingMovies, setIsLoadingMovies] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  // Load popular movies on mount
  useEffect(() => {
    const loadPopularMovies = async () => {
      if (!isAuthenticated || authLoading) return;

      setIsLoadingMovies(true);
      setError('');
      try {
        const movies = await getPopularMovies();
        setPopularMovies(movies);
      } catch (err) {
        setError('Failed to load movies. Please try again later.');
        console.error('Error loading popular movies:', err);
      } finally {
        setIsLoadingMovies(false);
      }
    };

    loadPopularMovies();
  }, [isAuthenticated, authLoading]);

  // Handle search
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    setError('');
    try {
      const results = await searchMovies(searchTerm.trim());
      
      // Fetch full movie details for each search result
      const movieIds = results.map((movie) => movie.imdbID);
      const moviePromises = movieIds.map((id) => getMovieById(id));
      const fullMovies = await Promise.all(moviePromises);
      const validMovies = fullMovies.filter((movie): movie is Movie => movie !== null);
      
      setSearchResults(validMovies);
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Error searching movies:', err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    // You can navigate to a movie detail page here
    console.log('Movie clicked:', movie);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-red-600 text-2xl font-bold cursor-pointer" onClick={() => router.push('/browse')}>
                NETFLIX
              </h1>
            </div>
            <div className="flex items-center space-x-4 flex-1 max-w-md mx-4">
              <form onSubmit={handleSearch} className="w-full">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search movies..."
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  aria-label="Search movies"
                />
              </form>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-white text-sm hidden sm:inline">Welcome, {user?.email}</span>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors text-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-900/30 border border-red-700 rounded-md p-4">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoadingMovies && (
          <div className="flex items-center justify-center py-20">
            <div className="text-white text-xl">Loading movies...</div>
          </div>
        )}

        {/* Search Results */}
        {searchTerm.trim() && (
          <div className="mb-8">
            {isSearching ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-white text-xl">Searching...</div>
              </div>
            ) : searchResults.length > 0 ? (
              <MovieGrid
                movies={searchResults}
                title={`Search Results for "${searchTerm}"`}
                onMovieClick={handleMovieClick}
              />
            ) : searchTerm.trim() && !isSearching ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No movies found for &quot;{searchTerm}&quot;</p>
              </div>
            ) : null}
          </div>
        )}

        {/* Popular Movies */}
        {!searchTerm.trim() && !isLoadingMovies && (
          <MovieGrid
            movies={popularMovies}
            title="Popular Movies"
            onMovieClick={handleMovieClick}
          />
        )}

        {/* Empty State */}
        {!isLoadingMovies && !searchTerm.trim() && popularMovies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No movies available at the moment.</p>
          </div>
        )}
      </main>
    </div>
  );
}
