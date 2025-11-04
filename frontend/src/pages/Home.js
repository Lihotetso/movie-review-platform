import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getReviews } from '../services/firebase';

const Home = () => {
  const [recentReviews, setRecentReviews] = useState([]);
  const [stats, setStats] = useState({ totalReviews: 0, totalMovies: 0 });

  useEffect(() => {
    loadRecentReviews();
  }, []);

  const loadRecentReviews = async () => {
    try {
      const reviews = await getReviews();
      // Get 3 most recent reviews
      const sortedReviews = reviews
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

      setRecentReviews(sortedReviews);
      setStats({
        totalReviews: reviews.length,
        totalMovies: [...new Set(reviews.map(r => r.movieTitle))].length
      });
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section bg-primary text-white py-5 mb-5 rounded">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">🎬 MovieReview Hub</h1>
          <p className="lead mb-4">
            Discover, Share, and Discuss Your Favorite Movies and Restaurants with the Community
          </p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <p>
                Join thousands of movie enthusiasts who share their honest reviews,
                ratings, and insights about the latest blockbusters and timeless classics.
              </p>
            </div>
          </div>
          <div className="mt-4">
            <Link to="/search" className="btn btn-light btn-lg me-3">
              🔍 Browse Movies
            </Link>
            <Link to="/review" className="btn btn-outline-light btn-lg">
              ✍️ Write Review
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container">
        <div className="row text-center mb-5">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h2 className="text-primary">{stats.totalReviews}+</h2>
                <p className="mb-0">Reviews Written</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h2 className="text-primary">{stats.totalMovies}+</h2>
                <p className="mb-0">Movies Reviewed</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h2 className="text-primary">5⭐</h2>
                <p className="mb-0">Average Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Reviews Section */}
        {recentReviews.length > 0 && (
          <div className="row">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>Recent Reviews</h3>
                <Link to="/search" className="btn btn-outline-primary">
                  View All Reviews
                </Link>
              </div>

              <div className="row">
                {recentReviews.map((review) => (
                  <div key={review.id} className="col-lg-4 col-md-6 mb-4">
                    <div className="card review-card h-100 shadow-sm">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <h6 className="card-title mb-0 text-truncate">
                            {review.movieTitle}
                          </h6>
                          <span className="badge bg-warning text-dark">
                            {review.rating}⭐
                          </span>
                        </div>
                        <p className="card-text review-text">
                          {review.text.length > 120
                            ? `${review.text.substring(0, 120)}...`
                            : review.text
                          }
                        </p>
                        <div className="review-footer mt-auto">
                          <small className="text-muted">
                            By {review.userName} • {new Date(review.createdAt.seconds * 1000).toLocaleDateString()}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="row mt-5">
          <div className="col-12 text-center">
            <div className="bg-light p-5 rounded">
              <h3>Ready to Share Your Thoughts?</h3>
              <p className="text-muted mb-4">
                Join our community of movie enthusiasts and start reviewing today!
              </p>
              <Link to="/review" className="btn btn-primary btn-lg">
                Get Started - It's Free!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
