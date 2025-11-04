import React, {useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRestaurant } from '../api';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function RestaurantDetails(){
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, authLoading] = useAuthState(auth);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    async function fetchData(){
      try{
        const rest = await getRestaurant(id);
        setRestaurant(rest);

        // Fetch reviews for this restaurant
        const q = query(collection(db, 'reviews'), where('movieId', '==', id), where('type', '==', 'restaurant'));
        const querySnapshot = await getDocs(q);
        const revs = [];
        querySnapshot.forEach((doc) => {
          revs.push({id: doc.id, ...doc.data()});
        });
        setReviews(revs);

        // Calculate average rating
        if (revs.length > 0) {
          const avg = revs.reduce((sum, r) => sum + r.rating, 0) / revs.length;
          setAverageRating(avg.toFixed(1));
        } else {
          setAverageRating(0);
        }
      }catch(err){
        console.error('Error fetching restaurant:', err);
      }finally{
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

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

  if (loading || authLoading) return <div className="text-center">Loading...</div>;
  if (!restaurant) return <div className="text-center">Restaurant not found</div>;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h2>{restaurant.title}</h2>
              <p className="text-muted">{restaurant.cuisine} Cuisine</p>
              <p><strong>Address:</strong> {restaurant.address}</p>
              <p><strong>Platform Rating:</strong> {restaurant.rating}⭐</p>
              <p><strong>User Average Rating:</strong> {averageRating > 0 ? `${averageRating}⭐ (${reviews.length} reviews)` : 'No ratings yet'}</p>
              <p>{restaurant.overview}</p>
              {user && (
                <Link to={`/add-review?type=restaurant&itemId=${id}`} className="btn btn-primary">Write Review</Link>
              )}
            </div>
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
                          <Link to={`/review?type=restaurant&itemId=${id}&edit=true&id=${review.id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                          <button onClick={() => deleteReview(review.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="mt-2">{review.text}</p>
                  <small className="text-muted">{new Date(review.createdAt.seconds * 1000).toLocaleDateString()}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
