import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return React.createElement(
    "div",
    {
      className: "hero-section position-relative overflow-hidden",
      style: {
        background: "linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url('https://images.unsplash.com/photo-1489599092549-46a75b81e3e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "60vh",
      },
    },
    React.createElement(
      "div",
      { className: "container d-flex align-items-center h-100" },
      React.createElement(
        "div",
        { className: "row w-100" },
        React.createElement(
          "div",
          { className: "col-lg-8 col-xl-6" },
          React.createElement(
            "div",
            { className: "hero-content text-white" },
            React.createElement(
              "h1",
              { className: "display-3 fw-bold mb-4", style: { animation: "slideInLeft 0.8s" } },
              "Discover Your Next Favorite Movie"
            ),
            React.createElement(
              "p",
              { className: "lead mb-4", style: { animation: "slideInLeft 1s" } },
              "Join thousands of movie enthusiasts sharing honest reviews and discovering new films. Your opinion matters!"
            ),
            React.createElement(
              "div",
              { className: "d-flex gap-3", style: { animation: "slideInLeft 1.2s" } },
              React.createElement(
                Link,
                { to: "/search", className: "btn btn-primary btn-lg px-4 py-3" },
                React.createElement("i", { className: "fas fa-search me-2" }),
                "Explore Movies"
              ),
              React.createElement(
                Link,
                { to: "/profile", className: "btn btn-outline-light btn-lg px-4 py-3" },
                "Join Community"
              )
            )
          )
        )
      )
    ),
    React.createElement(
      "style",
      null,
      `
      @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-50px); }
        to { opacity: 1; transform: translateX(0); }
      }
      .hero-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, rgba(0,123,255,0.1), rgba(0,123,255,0.05));
        z-index: 1;
      }
      .hero-content {
        position: relative;
        z-index: 2;
      }
      `
    )
  );
}
