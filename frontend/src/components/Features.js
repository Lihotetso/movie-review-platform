import React from "react";

export default function Features() {
  return React.createElement(
    "div",
    { className: "py-5 bg-light" },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "row text-center mb-5" },
        React.createElement(
          "div",
          { className: "col-12" },
          React.createElement(
            "h2",
            { className: "display-5 text-primary mb-3" },
            "Why Choose MovieReview Hub?"
          ),
          React.createElement(
            "p",
            { className: "lead text-muted" },
            "Discover the features that make our platform the ultimate destination for movie enthusiasts"
          )
        )
      ),
      React.createElement(
        "div",
        { className: "row g-4" },
        React.createElement(
          "div",
          { className: "col-md-4" },
          React.createElement(
            "div",
            { className: "card h-100 border-0 shadow-sm" },
            React.createElement(
              "div",
              { className: "card-body text-center p-4" },
              React.createElement(
                "div",
                { className: "mb-3" },
                React.createElement(
                  "i",
                  { className: "fas fa-search text-primary", style: { fontSize: "3rem" } }
                )
              ),
              React.createElement(
                "h5",
                { className: "card-title" },
                "Discover Movies"
              ),
              React.createElement(
                "p",
                { className: "card-text text-muted" },
                "Explore thousands of movies with our powerful search and discovery tools powered by TMDB"
              )
            )
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-4" },
          React.createElement(
            "div",
            { className: "card h-100 border-0 shadow-sm" },
            React.createElement(
              "div",
              { className: "card-body text-center p-4" },
              React.createElement(
                "div",
                { className: "mb-3" },
                React.createElement(
                  "i",
                  { className: "fas fa-star text-warning", style: { fontSize: "3rem" } }
                )
              ),
              React.createElement(
                "h5",
                { className: "card-title" },
                "Write Reviews"
              ),
              React.createElement(
                "p",
                { className: "card-text text-muted" },
                "Share your honest opinions and help others discover their next favorite movie"
              )
            )
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-4" },
          React.createElement(
            "div",
            { className: "card h-100 border-0 shadow-sm" },
            React.createElement(
              "div",
              { className: "card-body text-center p-4" },
              React.createElement(
                "div",
                { className: "mb-3" },
                React.createElement(
                  "i",
                  { className: "fas fa-users text-success", style: { fontSize: "3rem" } }
                )
              ),
              React.createElement(
                "h5",
                { className: "card-title" },
                "Join Community"
              ),
              React.createElement(
                "p",
                { className: "card-text text-muted" },
                "Connect with fellow movie lovers and engage in meaningful discussions"
              )
            )
          )
        )
      )
    )
  );
}
