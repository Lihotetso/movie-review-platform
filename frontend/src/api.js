import axios from 'axios';
const BACKEND = process.env.REACT_APP_BACKEND || 'http://localhost:5000';

// TMDB API configuration
const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_KEY = process.env.REACT_APP_TMDB_KEY;

// Mock data for testing when TMDB API is not available
const mockMovies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    release_date: "1994-09-23",
    poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"
  },
  {
    id: 2,
    title: "The Godfather",
    release_date: "1972-03-24",
    poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
  },
  {
    id: 3,
    title: "The Dark Knight",
    release_date: "2008-07-18",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    id: 4,
    title: "Pulp Fiction",
    release_date: "1994-10-14",
    poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"
  }
];

const mockRestaurants = [
  {
    id: 1,
    title: "Olive Garden",
    cuisine: "Italian",
    address: "123 Main St, Anytown, USA",
    rating: 4.2,
    overview: "A family-friendly Italian restaurant chain known for its unlimited soup, salad, and breadsticks."
  },
  {
    id: 2,
    title: "Sushi Palace",
    cuisine: "Japanese",
    address: "456 Oak Ave, Somewhere, USA",
    rating: 4.5,
    overview: "Authentic Japanese sushi and hibachi dining experience."
  },
  {
    id: 3,
    title: "Taco Bell",
    cuisine: "Mexican",
    address: "789 Pine Rd, Elsewhere, USA",
    rating: 3.8,
    overview: "Fast-food Mexican cuisine with a variety of tacos, burritos, and quesadillas."
  },
  {
    id: 4,
    title: "The Steakhouse",
    cuisine: "American",
    address: "101 Elm St, Nowhere, USA",
    rating: 4.7,
    overview: "Premium steaks and fine dining in an elegant atmosphere."
  }
];

export async function searchMovies(query){
  // Try TMDB API first if key is available
  if (TMDB_KEY) {
    try {
      const res = await axios.get(`${TMDB_BASE}/search/movie`, {
        params: { api_key: TMDB_KEY, query }
      });
      return res.data;
    } catch (error) {
      console.warn('TMDB API failed, falling back to mock data:', error.message);
    }
  }

  // Fallback to mock data
  const filteredMovies = mockMovies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase().trim())
  );

  return {
    results: filteredMovies,
    total_results: filteredMovies.length
  };
}

export async function getMovie(id){
  // Try TMDB API first if key is available
  if (TMDB_KEY) {
    try {
      const res = await axios.get(`${TMDB_BASE}/movie/${id}`, {
        params: { api_key: TMDB_KEY }
      });
      return res.data;
    } catch (error) {
      console.warn('TMDB API failed, falling back to mock data:', error.message);
    }
  }

  // Check if it's a mock movie
  const mockMovie = mockMovies.find(movie => movie.id === parseInt(id));
  if (mockMovie) {
    return mockMovie;
  }

  // Otherwise, try the backend
  const res = await axios.get(`${BACKEND}/api/movie/${id}`);
  return res.data;
}

export async function getRestaurant(id){
  // Check if it's a mock restaurant
  const mockRestaurant = mockRestaurants.find(restaurant => restaurant.id === parseInt(id));
  if (mockRestaurant) {
    return mockRestaurant;
  }

  // Otherwise, try the backend (assuming backend has /api/restaurant/:id)
  const res = await axios.get(`${BACKEND}/api/restaurant/${id}`);
  return res.data;
}


