import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Home from './pages/Home';
import Search from './pages/Search';
import MovieDetails from './pages/MovieDetails';
import RestaurantDetails from './pages/RestaurantDetails';
import Review from './pages/Review';
import AddReview from './pages/AddReview';
import ViewReview from './pages/ViewReview';
import Profile from './pages/Profile';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <Router>
      <div className="d-flex">
        {/* Left Sidebar */}
        <div className="sidebar bg-dark text-white p-3" style={{ width: '250px', minHeight: '100vh' }}>
          <div className="sidebar-header mb-4">
            <Link to="/" className="text-white text-decoration-none">
              <h4 className="mb-0">🎬 MovieReviews</h4>
            </Link>
          </div>
          {user && (
            <nav className="nav flex-column">
              <Link to="/" className="nav-link text-white mb-2">
                🏠 Home
              </Link>
              <Link to="/search" className="nav-link text-white mb-2">
                🔍 Search
              </Link>
              <Link to="/review" className="nav-link text-white mb-2">
                ✍️ Write Review
              </Link>
              <Link to="/profile" className="nav-link text-white mb-2">
                👤 Profile
              </Link>
            </nav>
          )}
          {user && (
            <div className="mt-auto">
              <div className="text-white small mb-2">
                Welcome, {user.email}
              </div>
              <button className="btn btn-outline-light btn-sm w-100" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={user ? <Home /> : <Navigate to="/profile" />} />
            <Route path="/search" element={user ? <Search /> : <Navigate to="/profile" />} />
            <Route path="/movie/:id" element={user ? <MovieDetails /> : <Navigate to="/profile" />} />
            <Route path="/restaurant/:id" element={user ? <RestaurantDetails /> : <Navigate to="/profile" />} />
            <Route path="/review" element={user ? <Review /> : <Navigate to="/profile" />} />
            <Route path="/add-review" element={user ? <AddReview /> : <Navigate to="/profile" />} />
            <Route path="/view-review/:id" element={user ? <ViewReview /> : <Navigate to="/profile" />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
