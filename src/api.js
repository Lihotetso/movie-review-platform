import axios from 'axios';
const BACKEND = process.env.REACT_APP_BACKEND || 'http://localhost:5000';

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
  { id: 101, title: 'The Golden Spoon', overview: 'Fine dining experience with exquisite cuisine and impeccable service.', address: '123 Main St, City', cuisine: 'Fine Dining', rating: 4.8 },
  { id: 102, title: 'Ocean Breeze Cafe', overview: 'Seafood and coastal vibes with fresh catches daily.', address: '456 Oak Ave, City', cuisine: 'Seafood', rating: 4.5 },
  { id: 103, title: 'Mountain View Grill', overview: 'Steaks and mountain views with premium cuts.', address: '789 Pine St, City', cuisine: 'Steakhouse', rating: 4.6 },
  { id: 104, title: 'Urban Eats', overview: 'Modern fusion cuisine blending traditional and contemporary flavors.', address: '321 Elm St, City', cuisine: 'Fusion', rating: 4.4 },
  { id: 105, title: 'Riverside Bistro', overview: 'French-inspired dishes with a cozy riverside atmosphere.', address: '654 Maple Ave, City', cuisine: 'French', rating: 4.3 },
  { id: 106, title: 'Mario\'s Italian Kitchen', overview: 'Authentic Italian cuisine with fresh ingredients and traditional recipes.', address: '987 Cedar St, City', cuisine: 'Italian', rating: 4.5 },
  { id: 107, title: 'Golden Dragon', overview: 'Traditional Chinese dishes with modern twists.', address: '147 Birch Ave, City', cuisine: 'Chinese', rating: 4.2 },
  { id: 108, title: 'Taco Fiesta', overview: 'Authentic Mexican street food and margaritas.', address: '258 Walnut St, City', cuisine: 'Mexican', rating: 4.7 },
  { id: 109, title: 'Burger Barn', overview: 'Juicy burgers and hand-cut fries made fresh daily.', address: '369 Spruce Ave, City', cuisine: 'American', rating: 4.3 },
  { id: 110, title: 'Sushi Palace', overview: 'Fresh sushi and sashimi with traditional Japanese flavors.', address: '741 Ash St, City', cuisine: 'Japanese', rating: 4.6 },
  { id: 111, title: 'Le Petit Bistro', overview: 'Cozy French bistro with classic dishes and wine.', address: '852 Fir St, City', cuisine: 'French', rating: 4.4 },
  { id: 112, title: 'Spice Garden', overview: 'Indian cuisine with authentic spices and flavors.', address: '963 Willow Ave, City', cuisine: 'Indian', rating: 4.5 },
  { id: 113, title: 'Mediterranean Delight', overview: 'Fresh Mediterranean dishes with olive oil and herbs.', address: '159 Poplar St, City', cuisine: 'Mediterranean', rating: 4.1 },
  { id: 114, title: 'BBQ Heaven', overview: 'Slow-smoked barbecue with homemade sauces.', address: '357 Hickory Ave, City', cuisine: 'Barbecue', rating: 4.8 },
  { id: 115, title: 'Vegan Paradise', overview: 'Plant-based dishes that are delicious and healthy.', address: '468 Chestnut St, City', cuisine: 'Vegan', rating: 4.0 }
];

export async function searchMovies(query){
  // For now, return mock data filtered by query
  // Uncomment the lines below when TMDB API key is available
  // const res = await axios.get(`${BACKEND}/api/search`, { params: { query }});
  // return res.data;

  // Mock implementation
  const filteredMovies = mockMovies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase().trim())
  );

  return {
    results: filteredMovies,
    total_results: filteredMovies.length
  };
}

export async function searchRestaurants(query){
  // Mock implementation for restaurants
  const filteredRestaurants = mockRestaurants.filter(restaurant =>
    restaurant.title.toLowerCase().includes(query.toLowerCase().trim())
  );

  return {
    results: filteredRestaurants,
    total_results: filteredRestaurants.length
  };
}

export async function getMovie(id){
  const res = await axios.get(`${BACKEND}/api/movie/${id}`);
  return res.data;
}

export async function getRestaurant(id){
  // Mock implementation for restaurants
  const restaurant = mockRestaurants.find(r => r.id === parseInt(id));
  if (!restaurant) throw new Error('Restaurant not found');
  return restaurant;
}
