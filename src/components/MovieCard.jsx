import React from 'react';
import { getImageUrl } from '../services/tmdbApi';
import StarRating from './StarRating';

const MovieCard = ({ movie, userRating, onRatingChange, onClick }) => {
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const averageRating = movie.vote_average ? (movie.vote_average / 2).toFixed(1) : '0.0';

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-96 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
          }}
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm font-semibold">
          {averageRating} ⭐
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{movie.title}</h3>
        <p className="text-gray-600 mb-3">{releaseYear}</p>
        {movie.genre_names && movie.genre_names.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {movie.genre_names.slice(0, 2).map((genre, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-2">Your Rating:</p>
          <StarRating
            rating={userRating || 0}
            onRatingChange={(rating) => onRatingChange(movie.id, rating)}
            interactive={true}
          />
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

