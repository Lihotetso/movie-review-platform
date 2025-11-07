import React, { useState, useEffect } from "react";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db, auth } from "../firebase";
import { Link } from "react-router-dom";

export default function MyReviews({ showIntro = true }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyReviews = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const q = query(
          collection(db, "reviews"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );

        const querySnapshot = await getDocs(q);
        const reviewsData = [];
        querySnapshot.forEach((doc) => {
          reviewsData.push({ id: doc.id, ...doc.data() });
        });

        setReviews(reviewsData);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyReviews();
  }, []);

  if (loading) {
    return React.createElement(
      "div",
      { className: "text-center py-5" },
      React.createElement(
        "div",
        { className: "spinner-border text-primary", role: "status" },
        React.createElement("span", { className: "visually-hidden" }, "Loading...")
      )
    );
  }

  return React.createElement(
    "div",
    { className: "container py-5" },
    React.createElement(
      "div",
      { className: "row" },
      React.createElement(
        "div",
        { className: "col-12" },
        showIntro && React.createElement(
          React.Fragment,
          null,
          React.createElement(
            "div",
            { className: "d-flex justify-content-between align-items-center mb-4 profile-hero" },
            React.createElement(
              "div",
              { className: "d-flex align-items-center gap-3" },
              React.createElement(
                "div",
                { className: "avatar bg-primary text-white d-flex align-items-center justify-content-center" },
                React.createElement(
                  "strong",
                  null,
                  "", // initials rendered via CSS fallback
                )
              ),
              React.createElement(
                "div",
                null,
                React.createElement(
                  "h3",
                  { className: "m-0" },
                  "Your Reviews"
                ),
                React.createElement(
                  "p",
                  { className: "text-muted mb-0" },
                  "Manage and view all your movie reviews in one place."
                )
              )
            ),
            React.createElement(
              "div",
              null,
              React.createElement(
                Link,
                { to: "/add-review", className: "btn btn-primary me-2" },
                React.createElement("i", { className: "fas fa-plus me-2" }),
                "Write Review"
              ),
              React.createElement(
                Link,
                { to: "/browse-movie", className: "btn btn-outline-primary" },
                "Browse Movies"
              )
            )
          ),
          React.createElement(
            "p",
            { className: "text-muted mb-4" },
            ""
          )
        )
      )
    ),
    reviews.length === 0 ? (
      React.createElement(
        "div",
        { className: "text-center py-5" },
        React.createElement(
          "div",
          { className: "mb-4" },
          React.createElement(
            "i",
            { className: "fas fa-film text-muted", style: { fontSize: "4rem" } }
          )
        ),
        React.createElement(
          "h4",
          { className: "text-primary mb-3" },
          "Welcome — we're glad you're here!"
        ),
        React.createElement(
          "p",
          { className: "mb-4 text-muted" },
          "Take your time exploring movies. When you find one you love, click 'Browse Movies to Review' and share your thoughts — there's no pressure, just your honest voice."
        ),
        React.createElement(
          Link,
          { to: "/browse-movie", className: "btn btn-primary btn-lg" },
          React.createElement("i", { className: "fas fa-search me-2" }),
          "Browse Movies to Review"
        )
      )
    ) : (
      React.createElement(
        "div",
        { className: "row g-4" },
        reviews.map((review) => (
          React.createElement(
            "div",
            { key: review.id, className: "col-md-6 col-lg-4" },
            React.createElement(
              "div",
              { className: "card h-100 shadow-sm" },
              React.createElement(
                "div",
                { className: "card-body" },
                React.createElement(
                  "div",
                  { className: "d-flex justify-content-between align-items-start mb-2" },
                  React.createElement(
                    "h6",
                    { className: "card-title text-truncate" },
                    review.movieTitle || "Movie Review"
                  ),
                  React.createElement(
                    "span",
                    { className: "badge bg-primary" },
                    review.rating ? `${review.rating}/5` : "No rating"
                  )
                ),
                React.createElement(
                  "p",
                  { className: "card-text text-muted small mb-3" },
                  review.text ? review.text.substring(0, 100) + "..." : "No review text"
                ),
                React.createElement(
                  "div",
                  { className: "d-flex justify-content-between align-items-center" },
                  React.createElement(
                    "small",
                    { className: "text-muted" },
                    review.createdAt ? new Date(review.createdAt.toDate()).toLocaleDateString() : "Unknown date"
                  ),
                  React.createElement(
                    Link,
                    { to: `/view-review/${review.id}`, className: "btn btn-outline-primary btn-sm" },
                    "View Full Review"
                  )
                )
              )
            )
          )
        ))
      )
    )
  );
}
