import React from "react";
import { Link } from "react-router-dom";

export default function Welcome() {
  return React.createElement(
    "div",
    {
      className: "d-flex align-items-center min-vh-100",
      style: {
        background: "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('https://images.unsplash.com/photo-1489599092549-46a75b81e3e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      },
    },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "row justify-content-center" },
        React.createElement(
          "div",
          { className: "col-md-8 col-lg-6" },
          React.createElement(
            "div",
            { className: "card shadow-lg border-0", style: { animation: "fadeInUp .6s" } },
            React.createElement(
              "div",
              { className: "card-body p-5 text-center" },
              React.createElement(
                "h1",
                { className: "display-4 text-primary mb-4" },
                "MovieReview Hub"
              ),
              React.createElement(
                "p",
                { className: "lead text-muted mb-4", style: { fontWeight: "bold", fontSize: "1.5rem" } },
                "Welcome to the ultimate movie review platform!"
              ),
              React.createElement(
                "p",
                { className: "mb-4" },
                "Discover, share, and discuss your favorite movies with a community of film enthusiasts. Write honest reviews, explore new releases, and connect with fellow movie lovers."
              ),
              React.createElement(
                "div",
                { className: "d-flex justify-content-center gap-3 mt-4" },
                React.createElement(
                  Link,
                  { to: "/profile", className: "btn btn-primary btn-lg px-4" },
                  "Login"
                ),
                React.createElement(
                  Link,
                  { to: "/signup", className: "btn btn-outline-primary btn-lg px-4" },
                  "Sign Up"
                )
              )
            )
          )
        )
      )
    ),
    React.createElement(
      "style",
      null,
      `@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`
    )
  );
}
