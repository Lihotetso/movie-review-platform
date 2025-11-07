import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { getMovie, getRestaurant } from "../api";

export default function AddReview() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const type = searchParams.get("type") || "movie";
  const itemId = searchParams.get("itemId");
  const prefillRating = parseInt(searchParams.get("prefillRating"), 10) || 5;

  const [user, loadingAuth] = useAuthState(auth);

  const [item, setItem] = useState(null);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(prefillRating);
  const [name, setName] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    async function loadData() {
      try {
        if (itemId) {
          const itemData = type === "restaurant" ? await getRestaurant(itemId) : await getMovie(itemId);
          setItem(itemData);
        }
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoadingData(false);
      }
    }

    loadData();
  }, [itemId, type]);

  // If a title was passed via query params (from browse), use it as a fallback
  useEffect(() => {
    const titleParam = new URLSearchParams(window.location.search).get("title");
    if (!item && titleParam) {
      setItem({ title: decodeURIComponent(titleParam) });
      setLoadingData(false);
    }
  }, [item]);

  // If the user is authenticated and name is empty, use their displayName as default
  useEffect(() => {
    if (user && !name) {
      setName(user.displayName || "");
    }
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!text.trim()) newErrors.text = "Review text is required";
    if (rating < 1 || rating > 5) newErrors.rating = "Rating must be between 1 and 5";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (!user) {
      alert("You must be logged in to submit a review");
      return;
    }

    const reviewData = {
      movieId: itemId,
      type,
      text,
      rating: Number(rating),
      userName: name,
      userId: user.uid,
      itemTitle: item?.title || item?.name || new URLSearchParams(window.location.search).get("title") || "Untitled",
      createdAt: serverTimestamp(),
    };

    // If offline, queue the review locally and sync later
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      try {
        const pending = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
        pending.push({ ...reviewData, queuedAt: Date.now() });
        localStorage.setItem('pendingReviews', JSON.stringify(pending));
        alert('You are offline — your review was saved locally and will be uploaded when you are back online.');
        navigate(`/${type}/${itemId}`);
        return;
      } catch (err) {
        console.error('Error saving pending review', err);
        alert('Failed to save review locally');
        return;
      }
    }

    try {
      await addDoc(collection(db, "reviews"), reviewData);
      alert("Review added successfully!");
      navigate(`/${type}/${itemId}`);
    } catch (err) {
      console.error(err);
      alert("Failed to save review");
    }
    try {

  // Sync pending reviews when back online
  useEffect(() => {
    let mounted = true;
    async function syncPending() {
      if (typeof navigator === 'undefined' || !navigator.onLine) return;
      try {
        const pending = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
        if (!pending || pending.length === 0) return;
        for (const p of pending) {
          try {
            // add to firestore, set server timestamp
            await addDoc(collection(db, 'reviews'), { ...p, createdAt: serverTimestamp() });
            // remove this item from pending after success
            const current = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
            const remaining = current.filter((x) => x.queuedAt !== p.queuedAt);
            localStorage.setItem('pendingReviews', JSON.stringify(remaining));
          } catch (err) {
            console.error('Error syncing pending review', err);
            // keep trying for remaining items later
          }
        }
        if (mounted) {
          // optionally notify the user
          const remaining = JSON.parse(localStorage.getItem('pendingReviews') || '[]');
          if (!remaining || remaining.length === 0) {
            // no-op or toast
          }
        }
      } catch (err) {
        console.error('Error during pending sync', err);
      }
    }

    syncPending();
    const onOnline = () => syncPending();
    window.addEventListener('online', onOnline);
    return () => {
      mounted = false;
      window.removeEventListener('online', onOnline);
    };
  }, []);
      await addDoc(collection(db, "reviews"), reviewData);
      alert("Review added successfully!");
      navigate(`/${type}/${itemId}`);
    } catch (err) {
      console.error(err);
      alert("Failed to save review");
    }
  };

  if (loadingAuth || loadingData) return <div className="text-center mt-5">Loading...</div>;

  // User not logged in → show login button
  if (!user)
    return (
      <div className="text-center mt-5">
        <p>Please log in to write a review.</p>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/profile")}
        >
          Go to Login
        </button>
      </div>
    );

  if (!item) return <div className="text-center mt-5">Item not found</div>;

  return (
    <div className="add-review-container">
      <div className="add-review-form">
        <h3>Add Movie Review</h3>
        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Your name</label>
            <input
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Rating (1-5)</label>
            <input
              type="number"
              min="1"
              max="5"
              className={`form-control ${errors.rating ? "is-invalid" : ""}`}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            />
            {errors.rating && <div className="invalid-feedback">{errors.rating}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Review</label>
            <textarea
              className={`form-control ${errors.text ? "is-invalid" : ""}`}
              rows="4"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your review..."
            />
            {errors.text && <div className="invalid-feedback">{errors.text}</div>}
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              Submit Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
