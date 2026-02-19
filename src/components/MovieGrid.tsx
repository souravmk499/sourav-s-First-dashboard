import React from 'react';
import { Movie } from '@/types/movie';
import MovieCard from './MovieCard';

interface MovieGridProps {
  movies: Movie[];
  title?: string;
  onMovieClick?: (movie: Movie) => void;
}

const MovieGrid: React.FC<MovieGridProps> = ({ movies, title, onMovieClick }) => {
  if (movies.length === 0) {
    return null;
  }

  return (
    <div className="mb-12">
      {title && (
        <h2 className="text-white text-2xl font-bold mb-4 px-4 md:px-0">{title}</h2>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 px-4 md:px-0">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={() => onMovieClick?.(movie)}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;
