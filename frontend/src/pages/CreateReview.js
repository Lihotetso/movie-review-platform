import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function CreateReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user] = useAuthState(auth);
  const [formData, setFormData] = useState({
    title: '',
    rating: 5,
    text: ''
  });

  useEffect(() => {
    // Get movie title from URL parameters
    const params = new URLSearchParams(location.search);
    const movieTitle = params.get('title');
    if (movieTitle) {
      setFormData(prev => ({
        ...prev,
        title: decodeURIComponent(movieTitle)
      }));
    }
  }, [location]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Please log in to create a review');
      return;
    }

    if (!formData.title.trim()) {
      setError('Movie title is required');
      return;
    }

    if (!formData.text.trim()) {
      setError('Review text is required');
      return;
    }

    if (formData.rating < 1 || formData.rating > 5) {
      setError('Rating must be between 1 and 5');
      return;
    }

    setLoading(true);
    try {
      const reviewData = {
        title: formData.title.trim(),
        text: formData.text.trim(),
        rating: Number(formData.rating),
        userId: user.uid,
        userName: user.displayName || user.email,
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, 'reviews'), reviewData);
      navigate('/');
    } catch (err) {
      setError('Failed to create review: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mt-4 text-center">
        <p>Please log in to create a review</p>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/profile')}
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3 className="mb-0">Create New Review</h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Movie Title</label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="rating" className="form-label">Rating (1-5)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="rating"
                    name="rating"
                    min="1"
                    max="5"
                    value={formData.rating}
                    onChange={handleChange}
                    required
                  />
                  <div className="text-warning fs-4">
                    {'★'.repeat(formData.rating)}{'☆'.repeat(5 - formData.rating)}
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="text" className="form-label">Your Review</label>
                  <textarea
                    className="form-control"
                    id="text"
                    name="text"
                    rows="4"
                    value={formData.text}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Review'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}