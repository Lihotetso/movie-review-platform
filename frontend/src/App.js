// src/App.js
import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Home from "./pages/Home";
import Search from "./pages/Search";
import MovieDetails from "./pages/MovieDetails";
import BrowseMovies from "./pages/BrowserMovie";
import Review from "./pages/Review";
import AddReview from "./pages/AddReview";
import ViewReview from "./pages/ViewReview";
import Profile from "./pages/Profile";
import SignUp from "./pages/Signup";
import Welcome from "./pages/Welcome";
import CreateReview from "./pages/CreateReview";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) {
    return React.createElement(
      "div",
      { style: { textAlign: "center", marginTop: "50px" } },
      "Loading..."
    );
  }

  return React.createElement(
    Router,
    null,
    React.createElement(
      "div",
      { style: { display: "flex", minHeight: "100vh" } },
      // Sidebar
      user && React.createElement(
        "div",
        {
          style: {
            width: "280px",
            backgroundColor: "#1a1a1a",
            color: "white",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            position: "sticky",
            top: 0,
          },
        },
        // Logo and Title
        React.createElement(
          "div",
          { 
            style: { 
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            } 
          },
          React.createElement(
            "span",
            { 
              style: { 
                fontSize: "1.5rem",
                color: "#e50914" // Netflix-like red
              } 
            },
            "🎬"
          ),
          React.createElement(
            "h4",
            { 
              style: { 
                margin: 0,
                fontSize: "1.5rem",
                fontWeight: "600",
                background: "linear-gradient(45deg, #e50914, #ff5f5f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              } 
            },
            "MovieReviews"
          )
        ),
        // Navigation Links
        React.createElement(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: "0.5rem" } },
          React.createElement(
            Link,
            { 
              to: "/",
              style: { 
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "background-color 0.2s",
                backgroundColor: window.location.pathname === "/" ? "#2d2d2d" : "transparent",
                ":hover": { backgroundColor: "#2d2d2d" }
              }
            },
            "🏠 Home"
          ),
          React.createElement(
            Link,
            { 
              to: "/browse-movie",
              style: { 
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "background-color 0.2s",
                backgroundColor: window.location.pathname === "/browse-movie" ? "#2d2d2d" : "transparent",
                ":hover": { backgroundColor: "#2d2d2d" }
              }
            },
            "🎥 Browse Movies"
          ),
          React.createElement(
            Link,
            { 
              to: "/search",
              style: { 
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "background-color 0.2s",
                backgroundColor: window.location.pathname === "/search" ? "#2d2d2d" : "transparent",
                ":hover": { backgroundColor: "#2d2d2d" }
              }
            },
            "🔍 Search"
          ),
          React.createElement(
            Link,
            { 
              to: "/profile",
              style: { 
                color: "white",
                textDecoration: "none",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "background-color 0.2s",
                backgroundColor: window.location.pathname === "/profile" ? "#2d2d2d" : "transparent",
                ":hover": { backgroundColor: "#2d2d2d" }
              }
            },
            "👤 Profile"
          )
        ),
        // User Section
        React.createElement(
          "div",
          { 
            style: { 
              marginTop: "auto",
              borderTop: "1px solid #2d2d2d",
              paddingTop: "1rem"
            } 
          },
          React.createElement(
            "div",
            { 
              style: { 
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1rem",
                padding: "0.5rem",
                borderRadius: "8px",
                backgroundColor: "#2d2d2d"
              } 
            },
            React.createElement(
              "span",
              { style: { fontSize: "1.25rem" } },
              "👋"
            ),
            React.createElement(
              "div",
              { style: { overflow: "hidden" } },
              React.createElement(
                "div",
                { style: { fontSize: "0.9rem", opacity: 0.7 } },
                "Welcome"
              ),
              React.createElement(
                "div",
                { style: { textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" } },
                user.email
              )
            )
          ),
          React.createElement(
            "button",
            {
              onClick: handleLogout,
              style: { 
                width: "100%",
                padding: "0.75rem",
                background: "linear-gradient(45deg, #e50914, #ff5f5f)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "opacity 0.2s",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem"
              }
            },
            "🚪 Logout"
          )
        )
      ),
      // Main Content
      React.createElement(
        "div",
        { style: { flex: 1, padding: "1rem" } },
        React.createElement(
          Routes,
          null,
          React.createElement(Route, {
            path: "/",
            element: user ? React.createElement(Home) : React.createElement(Welcome)
          }),
          React.createElement(Route, {
            path: "/search",
            element: user ? React.createElement(Search) : React.createElement(Navigate, { to: "/profile" })
          }),
          React.createElement(Route, {
            path: "/browse-movie",
            element: user ? React.createElement(BrowseMovies) : React.createElement(Navigate, { to: "/profile" })
          }),
          React.createElement(Route, {
            path: "/movie/:id",
            element: user ? React.createElement(MovieDetails) : React.createElement(Navigate, { to: "/profile" })
          }),
          React.createElement(Route, {
            path: "/review",
            element: user ? React.createElement(Review) : React.createElement(Navigate, { to: "/profile" })
          }),
          React.createElement(Route, {
            path: "/add-review",
            element: user ? React.createElement(AddReview) : React.createElement(Navigate, { to: "/profile" })
          }),
          React.createElement(Route, {
            path: "/view-review/:id",
            element: user ? React.createElement(ViewReview) : React.createElement(Navigate, { to: "/profile" })
          }),
          React.createElement(Route, { path: "/profile", element: React.createElement(Profile) }),
          React.createElement(Route, { path: "/signup", element: React.createElement(SignUp) }),
          React.createElement(Route, { path: "/welcome", element: React.createElement(Welcome) }),
          React.createElement(Route, { path: "/create-review", element: user ? React.createElement(CreateReview) : React.createElement(Navigate, { to: "/profile" }) })
        )
      )
    )
  );
}

export default App;