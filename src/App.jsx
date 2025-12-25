import React, { useState, useEffect, useMemo } from 'react';
import { getPopularMovies, searchMovies, getMovieDetails, getGenres } from './services/tmdbApi';
import MovieCard from './components/MovieCard';
import MovieDetails from './components/MovieDetails';
import SearchAndFilter from './components/SearchAndFilter';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedRating, setSelectedRating] = useState(0);
  const [genres, setGenres] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [userRatings, setUserRatings] = useState(() => {
    const saved = localStorage.getItem('movieRatings');
    return saved ? JSON.parse(saved) : {};
  });

  // Load movies and genres on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [moviesData, genresData] = await Promise.all([
          getPopularMovies(),
          getGenres()
        ]);
        setMovies(moviesData);
        setGenres(genresData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Search movies when query changes
  useEffect(() => {
    if (searchQuery.trim()) {
      const searchMoviesAsync = async () => {
        setLoading(true);
        try {
          const results = await searchMovies(searchQuery);
          setMovies(results);
        } catch (error) {
          console.error('Error searching movies:', error);
        } finally {
          setLoading(false);
        }
      };
      const timeoutId = setTimeout(searchMoviesAsync, 500);
      return () => clearTimeout(timeoutId);
    } else {
      const loadPopular = async () => {
        setLoading(true);
        try {
          const results = await getPopularMovies();
          setMovies(results);
        } catch (error) {
          console.error('Error loading movies:', error);
        } finally {
          setLoading(false);
        }
      };
      loadPopular();
    }
  }, [searchQuery]);

  // Add genre names to movies
  const moviesWithGenres = useMemo(() => {
    return movies.map(movie => ({
      ...movie,
      genre_names: movie.genre_ids
        ? movie.genre_ids
            .map(id => genres.find(g => g.id === id)?.name)
            .filter(Boolean)
        : []
    }));
  }, [movies, genres]);

  // Filter movies
  const filteredMovies = useMemo(() => {
    return moviesWithGenres.filter(movie => {
      // Genre filter
      if (selectedGenre && !movie.genre_ids?.includes(parseInt(selectedGenre))) {
        return false;
      }

      // Year filter
      if (selectedYear) {
        const movieYear = movie.release_date ? new Date(movie.release_date).getFullYear() : null;
        if (movieYear !== parseInt(selectedYear)) {
          return false;
        }
      }

      // Rating filter
      if (selectedRating > 0) {
        const movieRating = movie.vote_average ? movie.vote_average / 2 : 0;
        if (movieRating < selectedRating) {
          return false;
        }
      }

      return true;
    });
  }, [moviesWithGenres, selectedGenre, selectedYear, selectedRating]);

  // Handle movie click
  const handleMovieClick = async (movie) => {
    setSelectedMovie(movie);
    setLoading(true);
    try {
      const details = await getMovieDetails(movie.id);
      setMovieDetails(details);
    } catch (error) {
      console.error('Error loading movie details:', error);
      setMovieDetails(movie);
    } finally {
      setLoading(false);
    }
  };

  // Handle rating change
  const handleRatingChange = (movieId, rating) => {
    const newRatings = {
      ...userRatings,
      [movieId]: rating
    };
    setUserRatings(newRatings);
    localStorage.setItem('movieRatings', JSON.stringify(newRatings));
  };

  // Handle movie details rating change
  const handleDetailsRatingChange = (rating) => {
    if (selectedMovie) {
      handleRatingChange(selectedMovie.id, rating);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">🎬 Movie Review App</h1>
          <p className="mt-2 text-blue-100">Discover, search, and rate your favorite movies</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          selectedRating={selectedRating}
          onRatingChange={setSelectedRating}
          genres={genres}
        />

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No movies found. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-gray-600">
              Showing {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  userRating={userRatings[movie.id]}
                  onRatingChange={handleRatingChange}
                  onClick={() => handleMovieClick(movie)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {selectedMovie && movieDetails && (
        <MovieDetails
          movie={movieDetails}
          userRating={userRatings[selectedMovie.id]}
          onRatingChange={handleDetailsRatingChange}
          onClose={() => {
            setSelectedMovie(null);
            setMovieDetails(null);
          }}
        />
      )}
    </div>
  );
}

export default App;

