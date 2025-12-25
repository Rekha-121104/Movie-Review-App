# Movie Review App

A modern React application for browsing, searching, and rating movies using The Movie Database (TMDB) API.

## Features

- 🎬 **Movie Listings**: Browse popular movies with posters, titles, release years, and genres
- 🔍 **Search**: Search movies by title with real-time results
- 🎯 **Filtering**: Filter movies by genre, year, and minimum rating
- 📱 **Responsive Design**: Beautiful, mobile-friendly UI built with TailwindCSS
- ⭐ **Star Ratings**: Rate movies from 1-5 stars with visual feedback
- 📊 **Average Ratings**: View TMDB average ratings for each movie
- 🎭 **Movie Details**: Click any movie to see detailed information including cast, overview, and more
- 💾 **Persistent Ratings**: Your ratings are saved in localStorage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- TMDB API key (free at [themoviedb.org](https://www.themoviedb.org/settings/api))

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Get your TMDB API key:
   - Sign up at [themoviedb.org](https://www.themoviedb.org/)
   - Go to Settings > API
   - Request an API key
   - Copy your API key

4. Add your API key to the application:
   
   **Option 1 (Recommended)**: Use environment variables
   - Copy `.env.example` to `.env`
   - Add your API key: `VITE_TMDB_API_KEY=your-actual-api-key-here`
   
   **Option 2**: Direct configuration
   - Open `src/services/tmdbApi.js`
   - Replace `YOUR_API_KEY_HERE` with your actual API key

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:5173`

## Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **TailwindCSS**: Utility-first CSS framework
- **TMDB API**: The Movie Database API for movie data

## Project Structure

```
movie-review-app/
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx       # Movie card component
│   │   ├── MovieDetails.jsx    # Movie details modal
│   │   ├── SearchAndFilter.jsx # Search and filter controls
│   │   └── StarRating.jsx      # Star rating component
│   ├── services/
│   │   └── tmdbApi.js          # TMDB API service
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Features in Detail

### Search and Filter
- **Search Bar**: Type to search movies by title (debounced for performance)
- **Genre Filter**: Filter by movie genre (Action, Comedy, Drama, etc.)
- **Year Filter**: Filter movies by release year
- **Rating Filter**: Set minimum rating threshold (0-5 stars)

### Movie Cards
- Display movie poster, title, release year, and genres
- Show average TMDB rating
- Interactive star rating system
- Click to view full details

### Movie Details Modal
- Full movie information
- Cast information with photos
- Detailed overview
- Your personal rating
- Responsive design

### Rating System
- Click stars to rate (1-5 stars)
- Ratings persist in localStorage
- Visual feedback on hover
- Display average ratings from TMDB

## API Configuration

The app uses the TMDB API v3. If you don't have an API key, the app will fall back to mock data for demonstration purposes.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

This project is open source and available for educational purposes.

