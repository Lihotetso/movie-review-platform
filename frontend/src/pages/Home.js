import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { getMovie } from "../api";

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("welcomeSeen")) {
      setShowWelcome(true);
      localStorage.setItem("welcomeSeen", "true");
    }
  }, []);

  useEffect(() => {
    const fetchLatestReviews = async () => {
      try {
        const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"), limit(10));
        const querySnapshot = await getDocs(q);
        let reviewsData = [];
        querySnapshot.forEach((doc) => {
          reviewsData.push({ id: doc.id, ...doc.data() });
        });

        // Try to attach poster images for movie reviews (falls back gracefully)
        reviewsData = await Promise.all(
          reviewsData.map(async (r) => {
            try {
              if (r.type === 'movie' && r.movieId) {
                const movie = await getMovie(r.movieId);
                if (movie && movie.poster_path) {
                  r.poster = `https://image.tmdb.org/t/p/w185${movie.poster_path}`;
                }
              }
            } catch (err) {
              // ignore poster fetch errors
            }
            return r;
          })
        );

        setReviews(reviewsData);
        // DEBUG: log fetched reviews to help diagnose missing display issues
        console.log('Home: fetched reviews', reviewsData);
      } catch (error) {
        console.error("Error fetching latest reviews:", error);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchLatestReviews();
  }, []);

  // Helper to format createdAt that might be a Firestore Timestamp, JS Date, or string
  function formatDate(createdAt) {
    if (!createdAt) return "";
    // Firestore Timestamp with seconds
    if (createdAt.seconds) return new Date(createdAt.seconds * 1000).toLocaleDateString();
    // Firestore Timestamp (with toDate)
    if (typeof createdAt.toDate === 'function') return createdAt.toDate().toLocaleDateString();
    // JS Date or string
    const d = new Date(createdAt);
    if (!isNaN(d)) return d.toLocaleDateString();
    return "";
  }

  const closeModal = () => setShowWelcome(false);

  // Build the content separately to simplify nesting and avoid syntax issues
  const title = React.createElement("h2", { className: "text-center mb-4" }, "Latest Reviews");

  const loadingNode = React.createElement(
    "div",
    { className: "text-center" },
    React.createElement("div", { className: "spinner-border text-primary", role: "status" },
      React.createElement("span", { className: "visually-hidden" }, "Loading...")
    )
  );

  const emptyNode = React.createElement(
    "p",
    { className: "text-center text-muted" },
    "No reviews yet. Be the first to write one!"
  );

  const reviewsGrid = React.createElement(
    "div",
    { className: "row g-3" },
    ...reviews.map((review) => {
      const posterNode = review.poster
        ? React.createElement("img", { src: review.poster, className: "card-img-top", alt: review.itemTitle || review.movieTitle || "Poster", style: { height: 300, objectFit: 'cover' } })
        : React.createElement("div", { style: { height: 300, background: '#eee' } });

      const movieLink = review.movieId
        ? React.createElement(Link, { to: `/movie/${review.movieId}`, className: "btn btn-sm btn-outline-secondary" }, "View movie")
        : null;

      const cardBody = React.createElement(
        "div",
        { className: "card-body" },
        React.createElement("h5", { className: "card-title" }, review.itemTitle || review.movieTitle || "Untitled"),
        React.createElement("p", { className: "card-text" }, review.text),
        React.createElement(
          "div",
          { className: "d-flex justify-content-between align-items-center mt-3" },
          React.createElement("small", { className: "text-muted" }, formatDate(review.createdAt) || ""),
          movieLink
        )
      );

      const card = React.createElement(
        Link,
        { to: `/view-review/${review.id}`, className: "card h-100 text-decoration-none text-dark" },
        posterNode,
        cardBody
      );

      return React.createElement("div", { key: review.id, className: "col-12 col-md-6 col-lg-4" }, card);
    })
  );

  const content = loadingReviews ? loadingNode : reviews.length === 0 ? emptyNode : reviewsGrid;

  return React.createElement(
    "div",
    { className: "container mt-4" },
    // Welcome Section
    React.createElement(
      "div",
      { className: "text-center mb-5" },
      React.createElement("h1", { className: "display-4 mb-3" }, "Welcome to Movie Review Platform"),
      React.createElement(
        "p",
        { className: "lead mb-4" },
        "An application where users can create reviews and ratings for movies, read others' reviews, update their own, and delete them."
      ),
      React.createElement(
        "div",
        { className: "d-flex justify-content-center gap-3" },
        React.createElement(
          Link,
          { to: "/search", className: "btn btn-primary" },
          "Search Movies"
        ),
        React.createElement(
          Link,
          { to: "/create-review", className: "btn btn-outline-primary" },
          "Write Review"
        )
      )
    ),
    // Reviews Section with title and content
    React.createElement("hr", { className: "my-5" }),
    title,
    content
  );
}
