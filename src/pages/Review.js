import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { collection, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { getMovie, getRestaurant } from "../api";

export default function Review() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const type = searchParams.get("type") || "movie";
  const itemId = searchParams.get("itemId");
  const edit = searchParams.get("edit") === "true";
  const reviewId = searchParams.get("id");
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
      if (!itemId) {
        setLoadingData(false);
        return;
      }

      try {
        setLoadingData(true);

        // Edit mode: load existing review
        if (edit && reviewId && user) {
          const reviewDoc = await getDoc(doc(db, "reviews", reviewId));
          if (!reviewDoc.exists()) {
            alert("Review not found");
            navigate("/");
            return;
          }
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

        // Fetch item
        let fetchedItem;
        if (type === "movie") {
          fetchedItem = await getMovie(itemId);
        } else if (type === "restaurant") {
          fetchedItem = await getRestaurant(itemId);
        }

        if (!fetchedItem) {
          throw new Error("Item data is empty");
        }

        setItem(fetchedItem);
      } catch (err) {
        console.error("Load error:", err);
        alert(`Could not load ${type}: ${err.message}`);
      } finally {
        setLoadingData(false);
      }
    }

    loadData();
  }, [itemId, type, edit, reviewId, user, navigate]);

  useEffect(() => {
    if (user && !name) {
      setName(user.displayName || "");
    }
  }, [user, name]);

  const submit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!text.trim()) newErrors.text = "Review text is required";
    if (rating < 1 || rating > 5) newErrors.rating = "Rating must be 1–5";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (!user) {
      alert("Please log in to submit a review");
      return;
    }

    const reviewData = {
      movieId: itemId,
      type,
      text,
      rating: Number(rating),
      userName: name,
      userId: user.uid,
      movieTitle: item?.title || item?.name || "Unknown",
      createdAt: new Date(),
    };

    try {
      if (edit && reviewId) {
        await updateDoc(doc(db, "reviews", reviewId), reviewData);
        alert("Review updated!");
      } else {
        await addDoc(collection(db, "reviews"), reviewData);
        alert("Review submitted!");
      }
      navigate(`/${type}/${itemId}`);
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to save review");
    }
  };

  const deleteReview = async () => {
    if (!window.confirm("Delete this review?")) return;
    try {
      await deleteDoc(doc(db, "reviews", reviewId));
      alert("Review deleted");
      navigate(`/${type}/${itemId}`);
    } catch (err) {
      alert("Failed to delete");
    }
  };

  if (loadingAuth) return <div className="text-center mt-5">Loading user...</div>;
  if (loadingData) return <div className="text-center mt-5">Loading item...</div>;

  if (!user)
    return (
      <div className="text-center mt-5">
        <p>Please log in to write a review.</p>
        <button className="btn btn-primary" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    );

  if (!item)
    return (
      <div className="text-center mt-5 text-danger">
        <p><strong>Item not found</strong></p>
        <p>Check the ID or search again.</p>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <h3>{edit ? "Edit" : "Write"} {type === "movie" ? "Movie" : "Restaurant"} Review</h3>
          <div className="card mb-3">
            <div className="card-body">
              <h5>{item.title || item.name}</h5>
            </div>
          </div>

          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label">Your Name</label>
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
              <label className="form-label">Your Review</label>
              <textarea
                className={`form-control ${errors.text ? "is-invalid" : ""}`}
                rows="5"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share your thoughts..."
              />
              {errors.text && <div className="invalid-feedback">{errors.text}</div>}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-success">
                {edit ? "Update" : "Submit"} Review
              </button>
              {edit && (
                <button type="button" className="btn btn-danger" onClick={deleteReview}>
                  Delete
                </button>
              )}
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}