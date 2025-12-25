import React from 'react';
import { getImageUrl } from '../services/tmdbApi';
import StarRating from './StarRating';

const MovieDetails = ({ movie, userRating, onRatingChange, onClose }) => {
  if (!movie) return null;

  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const averageRating = movie.vote_average ? (movie.vote_average / 2).toFixed(1) : '0.0';
  const cast = movie.credits?.cast?.slice(0, 5) || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              className="w-full h-auto object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
              }}
            />
          </div>
          <div className="md:w-2/3 p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{movie.title}</h2>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-gray-600">{releaseYear}</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-600">{movie.runtime || 'N/A'} min</span>
              <span className="text-gray-600">•</span>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">⭐</span>
                <span className="font-semibold">{averageRating}</span>
              </div>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Your Rating:</h3>
              <StarRating
                rating={userRating || 0}
                onRatingChange={onRatingChange}
                interactive={true}
                size="lg"
              />
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Overview</h3>
              <p className="text-gray-700 leading-relaxed">{movie.overview || 'No overview available.'}</p>
            </div>

            {cast.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Cast</h3>
                <div className="flex flex-wrap gap-4">
                  {cast.map((actor) => (
                    <div key={actor.id} className="text-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-2 overflow-hidden">
                        {actor.profile_path ? (
                          <img
                            src={getImageUrl(actor.profile_path)}
                            alt={actor.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-sm font-medium">{actor.name}</p>
                      <p className="text-xs text-gray-600">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {movie.release_date && (
              <div className="text-sm text-gray-600">
                <strong>Release Date:</strong> {new Date(movie.release_date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;

