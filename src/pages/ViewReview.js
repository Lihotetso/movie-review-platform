import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function ViewReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, loadingAuth] = useAuthState(auth);
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchReview() {
      try {
        const reviewDoc = await getDoc(doc(db, 'reviews', id));
        if (reviewDoc.exists()) {
          setReview({ id: reviewDoc.id, ...reviewDoc.data() });
        } else {
          setError('Review not found');
        }
      } catch (err) {
        console.error('Error fetching review:', err);
        setError('Failed to load review');
      } finally {
        setLoading(false);
      }
    }
    fetchReview();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await deleteDoc(doc(db, 'reviews', id));
      alert('Review deleted successfully!');
      navigate(`/${review.type}/${review.movieId}`);
    } catch (err) {
      console.error('Error deleting review:', err);
      alert('Failed to delete review');
    }
  };

  if (loading || loadingAuth) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="text-center mt-5">{error}</div>;
  if (!review) return <div className="text-center mt-5">Review not found</div>;

  // Helper to format createdAt that might be a Firestore Timestamp, JS Date, or string
  function formatDate(createdAt) {
    if (!createdAt) return '';
    // Firestore Timestamp
    if (createdAt.seconds) return new Date(createdAt.seconds * 1000).toLocaleDateString();
    // Firestore Timestamp (with toDate)
    if (typeof createdAt.toDate === 'function') return createdAt.toDate().toLocaleDateString();
    // JS Date or string
    const d = new Date(createdAt);
    if (!isNaN(d)) return d.toLocaleDateString();
    return '';
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h3>Review Details</h3>
              <Link to={`/${review.type}/${review.movieId}`} className="btn btn-secondary">Back to {review.type === 'movie' ? 'Movie' : 'Restaurant'}</Link>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <h5>{review.movieTitle}</h5>
                <p className="text-muted">Reviewed by {review.userName}</p>
              </div>
              <div className="mb-3">
                <div className="text-warning fs-4">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
                <small className="text-muted">Rating: {review.rating}/5</small>
              </div>
              <div className="mb-3">
                <h6>Review:</h6>
                <p>{review.text}</p>
              </div>
              <div className="mb-3">
                <small className="text-muted">Posted on {formatDate(review.createdAt)}</small>
              </div>
              {user && user.uid === review.userId && (
                <div className="d-flex gap-2">
                  <Link to={`/review?type=${review.type}&itemId=${review.movieId}&edit=true&id=${review.id}`} className="btn btn-primary">Edit Review</Link>
                  <button onClick={handleDelete} className="btn btn-danger">Delete Review</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
