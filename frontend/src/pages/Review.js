import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { collection, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { getMovie } from "../api";

export default function Review() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const type = searchParams.get("type") || "movie";
  const itemId = searchParams.get("itemId");
  const edit = searchParams.get("edit");
  const reviewId = searchParams.get("id");
  // allow quick prefill of rating from query param (e.g. ?prefillRating=4)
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
        // If user not yet loaded, proceed to load movie data — the component will
        // show a login button if the user is not authenticated when submitting.
        // But we still want item details to be available even before auth finishes.

        if (edit && reviewId) {
          const reviewDoc = await getDoc(doc(db, "reviews", reviewId));
          if (reviewDoc.exists()) {
            const reviewData = reviewDoc.data();
            if (reviewData.userId !== user.uid) {
              alert("You can only edit your own reviews");
              navigate("/");
              return;
            }
            setText(reviewData.text || "");
            setRating(reviewData.rating || 5);
            setName(reviewData.userName || "");
          }
        }

        if (itemId) {
          const itemData = await getMovie(itemId);
          setItem(itemData);
        }
        // If a title was provided via query param (from browse page), and getMovie
        // didn't return a title, use the provided title as a fallback so reviews
        // aren't saved as "Untitled"
        const titleParam = new URLSearchParams(window.location.search).get("title");
        if (!item && titleParam) {
          setItem({ title: decodeURIComponent(titleParam) });
        }
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoadingData(false);
      }
    }

    loadData();
  }, [user, edit, reviewId, itemId, type, navigate]);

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
      // Prefer the fetched item's title, but fall back to title query param when provided
      movieTitle: item?.title || item?.name || new URLSearchParams(window.location.search).get("title") || "Untitled",
      createdAt: new Date()
    };

    try {
      if (edit && reviewId) {
        await updateDoc(doc(db, "reviews", reviewId), reviewData);
        alert("Review updated successfully!");
      } else {
        await addDoc(collection(db, "reviews"), reviewData);
        alert("Review added successfully!");
      }
      navigate(`/${type}/${itemId}`);
    } catch (err) {
      console.error(err);
      alert("Failed to save review");
    }
  };

  const deleteReview = async () => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await deleteDoc(doc(db, "reviews", reviewId));
      alert("Review deleted successfully!");
      navigate(`/${type}/${itemId}`);
    } catch (err) {
      console.error(err);
      alert("Failed to delete review");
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
          onClick={() => navigate("/login")}
        >
          Go to Login
        </button>
      </div>
    );

  if (!item) return <div className="text-center mt-5">Item not found</div>;

  return (
    <div className="add-review-container">
      <div className="add-review-form">
        <h3>{edit ? "Edit" : "Add"} Movie Review</h3>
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
              {edit ? "Update" : "Submit"} Review
            </button>
            {edit && (
              <button type="button" className="btn btn-danger" onClick={deleteReview}>
                Delete Review
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
