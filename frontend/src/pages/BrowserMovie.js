import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const TMDB_KEY = process.env.REACT_APP_TMDB_KEY;

export default function BrowseMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        // Use TMDB trending endpoint (latest trending movies for the day)
        const response = await axios.get(
          `https://api.themoviedb.org/3/trending/movie/day?api_key=${TMDB_KEY}`
        );
        setMovies((response.data.results || []).slice(0, 12));
      } catch (err) {
        console.error("Error fetching movies:", err);
        // If offline, try to read cached movies from localStorage
        if (typeof navigator !== "undefined" && !navigator.onLine) {
          try {
            const cached = localStorage.getItem("trendingMovies");
            if (cached) {
              setMovies(JSON.parse(cached));
              setError(null);
              return;
            }
          } catch (e) {
            console.error("Error reading cached movies", e);
          }
        }

        const errorMessage = !TMDB_KEY
          ? "TMDB API key is missing. Please check your environment configuration."
          : err.response?.status === 401
            ? "Invalid TMDB API key. Please check your configuration."
            : "Failed to load movies. Please try again later.";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }
    fetchMovies();
  }, []);

  // When movies change while online, cache them for offline use
  useEffect(() => {
    try {
      if (movies && movies.length > 0) {
        localStorage.setItem("trendingMovies", JSON.stringify(movies));
        localStorage.setItem("trendingMoviesFetchedAt", String(Date.now()));
      }
    } catch (e) {
      // ignore storage errors
      console.error("Error caching movies", e);
    }
  }, [movies]);

  if (loading) {
    return React.createElement(
      "div",
      { className: "container mt-5" },
      React.createElement(
        "div",
        { className: "text-center" },
        React.createElement(
          "div",
          { className: "spinner-border text-primary", role: "status" },
          React.createElement(
            "span",
            { className: "visually-hidden" },
            "Loading..."
          )
        )
      )
    );
  }

  if (error) {
    return React.createElement(
      "div",
      { className: "container mt-5" },
      React.createElement(
        "div",
        { className: "alert alert-danger", role: "alert" },
        error
      )
    );
  }

  return React.createElement(
    React.Fragment,
    null,
    // Add custom styles for hover effect
    React.createElement(
      "style",
      null,
      `
        .movie-card {
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .movie-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
        }
        .movie-title {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          height: 48px;
        }
        .movie-overview {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          height: 72px;
        }
      `
    ),
    // Main content
    React.createElement(
      "div",
      { className: "container py-5" },
      React.createElement(
        "div",
        { className: "d-flex justify-content-between align-items-center mb-4" },
        React.createElement(
          "h2",
          { className: "m-0" },
          "Trending Movies"
        ),
        React.createElement(
          "div",
          { className: "text-muted" },
          `Showing ${movies.length} movies`
        )
      ),
      React.createElement(
        "div",
        { className: "row g-4" },
        movies.map((movie) =>
          React.createElement(
            "div",
            { key: movie.id, className: "col-sm-6 col-md-4 col-lg-3" },
            React.createElement(
              "div",
              { className: "card h-100 shadow-sm movie-card" },
              // Poster
              React.createElement(
                Link,
                { to: `/movie/${movie.id}`, className: "text-decoration-none" },
                movie.poster_path
                  ? React.createElement("img", {
                      src: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                      className: "card-img-top",
                      alt: movie.title,
                      style: { height: "400px", objectFit: "cover" },
                    })
                  : React.createElement(
                      "div",
                      {
                        className: "card-img-top bg-light d-flex align-items-center justify-content-center",
                        style: { height: "400px" },
                      },
                      React.createElement(
                        "span",
                        { className: "text-muted" },
                        "No image available"
                      )
                    )
              ),
              // Card Body
              React.createElement(
                "div",
                { className: "card-body d-flex flex-column" },
                React.createElement(
                  Link,
                  {
                    to: `/movie/${movie.id}`,
                    className: "text-decoration-none text-dark",
                  },
                  React.createElement(
                    "h5",
                    { className: "card-title movie-title mb-2" },
                    movie.title
                  )
                ),
                React.createElement(
                  "p",
                  { className: "card-text text-muted movie-overview mb-3" },
                  movie.overview
                ),
                React.createElement(
                  "div",
                  {
                    className: "d-flex justify-content-between align-items-center mt-auto",
                  },
                  React.createElement(
                    "div",
                    { className: "text-warning" },
                    "★ ",
                    (movie.vote_average / 2).toFixed(1)
                  ),
                  React.createElement(
                    "div",
                    { className: "btn-group" },
                    React.createElement(
                      Link,
                      {
                        to: `/movie/${movie.id}`,
                        className: "btn btn-sm btn-outline-primary",
                      },
                      "Details"
                    ),
                    React.createElement(
                      Link,
                      {
                        to: `/review?type=movie&itemId=${movie.id}&title=${encodeURIComponent(movie.title)}&prefillRating=5`,
                        className: "btn btn-sm btn-primary",
                      },
                      "Review"
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}