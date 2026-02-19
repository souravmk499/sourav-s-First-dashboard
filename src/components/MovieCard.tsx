import React from 'react';
import Image from 'next/image';
import { Movie } from '@/types/movie';

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className="group relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`${movie.Title} (${movie.Year})`}
    >
      {/* Poster */}
      <div className="relative w-full aspect-[2/3] bg-gray-800">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <Image
            src={movie.Poster}
            alt={movie.Title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <span className="text-gray-500 text-sm">No Poster</span>
          </div>
        )}
      </div>

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-end">
        <div className="w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
            {movie.Title}
          </h3>
          <p className="text-gray-300 text-xs mb-2">{movie.Year}</p>
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-xs">★</span>
              <span className="text-white text-xs">{movie.imdbRating}</span>
            </div>
          )}
          {movie.Genre && movie.Genre !== 'N/A' && (
            <p className="text-gray-400 text-xs line-clamp-1">{movie.Genre}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
