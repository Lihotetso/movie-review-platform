import React, {useEffect, useState} from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovie } from '../api';
import { collection, query, where, getDocs, deleteDoc, doc, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';

export default function MovieDetails(){
  const { id } = useParams();
  const [user, loading] = useAuthState(auth);
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [quickLoading, setQuickLoading] = useState(false);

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

  // Fetch movie details and reviews. Reviews are refreshed via `fetchReviews` so
  // quick-rate can call it again to get the latest state.
  async function fetchReviews() {
    try{
      const q = query(collection(db, 'reviews'), where('movieId', '==', id), where('type', '==', 'movie'));
      const snap = await getDocs(q);
      const reviewData = snap.docs.map(d=>({ id: d.id, ...d.data() }));
      setReviews(reviewData);

      // Calculate average rating
      if (reviewData.length > 0) {
        const avg = reviewData.reduce((sum, r) => sum + Number(r.rating), 0) / reviewData.length;
        setAverageRating(avg.toFixed(1));
      } else {
        setAverageRating(0);
      }
    }catch(err){
      console.warn(err);
    }
  }

  useEffect(()=>{
    getMovie(id).then(setMovie).catch(()=>{});
    fetchReviews();
  },[id]);

  // One-click rating: submit a minimal review with only a rating and refresh list
  async function quickRate(n) {
    if (!user) {
      alert('Please log in to rate');
      return;
    }
    if (quickLoading) return;
    setQuickLoading(true);
    try{
      const reviewData = {
        movieId: id,
        type: 'movie',
        // provide a short default text for quick ratings so they appear in the list
        text: `Quick rating (${n}★)`,
        rating: Number(n),
        userName: user.displayName || user.email || 'Anonymous',
        userId: user.uid,
        movieTitle: movie?.title || '',
        createdAt: serverTimestamp()
      };
      await addDoc(collection(db, 'reviews'), reviewData);
      // refresh reviews after submit
      await fetchReviews();
    }catch(err){
      console.error(err);
      alert('Failed to submit rating');
    }finally{
      setQuickLoading(false);
    }
  }

  async function deleteReview(reviewId){
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try{
      await deleteDoc(doc(db, 'reviews', reviewId));
      setReviews(reviews.filter(r => r.id !== reviewId));
      // Recalculate average rating
      const remainingReviews = reviews.filter(r => r.id !== reviewId);
      if (remainingReviews.length > 0) {
        const avg = remainingReviews.reduce((sum, r) => sum + r.rating, 0) / remainingReviews.length;
        setAverageRating(avg.toFixed(1));
      } else {
        setAverageRating(0);
      }
    }catch(err){
      alert('Failed to delete review');
    }
  }

  // Render the page layout immediately and show placeholders for movie if it's still loading.
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            {movie ? (
              <>
                <img src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`} className="card-img-top" alt={movie.title} />
                <div className="card-body">
                  <h2>{movie.title}</h2>
                  <p className="text-muted">Release: {movie.release_date}</p>
                  <p><strong>Average Rating:</strong> {averageRating > 0 ? `${averageRating}⭐ (${reviews.length} reviews)` : 'No ratings yet'}</p>
                  <p>{movie.overview}</p>
                  {user && (
                    <>
                      <Link to={`/add-review?type=movie&itemId=${id}`} className="btn btn-primary me-2">Write Review</Link>
                      {/* Quick-rate buttons submit rating immediately without opening the full form */}
                      {[1,2,3,4,5].map(n => (
                        <button key={n} className="btn btn-sm btn-outline-warning me-1" onClick={() => quickRate(n)} disabled={quickLoading}>
                          {n}★
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </>
            ) : (
              // Placeholder content while movie details load
              <div className="card-body">
                <div style={{height: 342, background: '#eee'}} className="mb-3"></div>
                <h2 className="placeholder-glow"><span className="placeholder col-6"></span></h2>
                <p className="text-muted placeholder-glow"><span className="placeholder col-4"></span></p>
                <p className="placeholder-glow"><span className="placeholder col-12"></span></p>
                {user && (
                  // quick rate buttons: clickable stars that open the review page with a prefilled rating
                  <div className="mt-2">
                    <small className="text-muted d-block mb-1">Quick rate:</small>
                    {[1,2,3,4,5].map(n => (
                      <Link key={n} to={`/review?type=movie&itemId=${id}&prefillRating=${n}`} className="btn btn-sm btn-outline-warning me-1">{n}★</Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="col-md-8">
          <h3>Reviews ({reviews.length})</h3>
          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="card mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <h5>{review.userName}</h5>
                      <div className="text-warning">
                        {'★'.repeat(review.rating)}{'☆'.repeat(5-review.rating)}
                      </div>
                    </div>
                    <div>
                      <Link to={`/view-review/${review.id}`} className="btn btn-sm btn-outline-info me-2">View</Link>
                      {user && user.uid === review.userId && (
                        <>
                          <Link to={`/review?type=movie&itemId=${id}&edit=true&id=${review.id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                          <button onClick={() => deleteReview(review.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="mt-2">{review.text}</p>
                  <small className="text-muted">{formatDate(review.createdAt)}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
