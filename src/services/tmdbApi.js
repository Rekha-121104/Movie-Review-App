// TMDB API Configuration
// Get API key from environment variable or use default
// To use: Create a .env file in the root directory with: VITE_TMDB_API_KEY=your_api_key_here
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '50e57accb764b416b853e44d5ea4dc7a';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// Fetch popular movies
export const getPopularMovies = async (page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
    );
    if (!response.ok) throw new Error('Failed to fetch movies');
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    // Return mock data as fallback
    return getMockMovies();
  }
};

// Search movies
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
    );
    if (!response.ok) throw new Error('Failed to search movies');
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

// Get movie details
export const getMovieDetails = async (movieId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits`
    );
    if (!response.ok) throw new Error('Failed to fetch movie details');
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Get genres
export const getGenres = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
    );
    if (!response.ok) throw new Error('Failed to fetch genres');
    const data = await response.json();
    return data.genres;
  } catch (error) {
    console.error('Error fetching genres:', error);
    return [];
  }
};

// Get image URL
export const getImageUrl = (path) => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `${IMAGE_BASE_URL}${path}`;
};

// Mock data fallback
const getMockMovies = () => {
  return [
    {
      id: 1,
      title: 'The Shawshank Redemption',
      release_date: '1994-09-23',
      poster_path: null,
      vote_average: 9.3,
      overview: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      genre_ids: [18, 80]
    },
    {
      id: 2,
      title: 'The Godfather',
      release_date: '1972-03-24',
      poster_path: null,
      vote_average: 9.2,
      overview: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      genre_ids: [18, 80]
    },
    {
      id: 3,
      title: 'Pulp Fiction',
      release_date: '1994-10-14',
      poster_path: null,
      vote_average: 8.9,
      overview: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      genre_ids: [18, 80]
    },
    {
      id: 4,
      title: 'The Dark Knight',
      release_date: '2008-07-18',
      poster_path: null,
      vote_average: 9.0,
      overview: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      genre_ids: [28, 18, 80]
    },
    {
      id: 5,
      title: 'Fight Club',
      release_date: '1999-10-15',
      poster_path: null,
      vote_average: 8.8,
      overview: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
      genre_ids: [18]
    }
  ];
};

