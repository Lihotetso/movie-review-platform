import React from "react";

export default function Stats() {
  return React.createElement(
    "div",
    { className: "py-5 bg-primary text-white" },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "row text-center" },
        React.createElement(
          "div",
          { className: "col-md-3 mb-4" },
          React.createElement(
            "div",
            { className: "stat-item" },
            React.createElement(
              "h3",
              { className: "display-4 mb-2" },
              "10K+"
            ),
            React.createElement(
              "p",
              { className: "mb-0" },
              "Movies Reviewed"
            )
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-3 mb-4" },
          React.createElement(
            "div",
            { className: "stat-item" },
            React.createElement(
              "h3",
              { className: "display-4 mb-2" },
              "5K+"
            ),
            React.createElement(
              "p",
              { className: "mb-0" },
              "Active Users"
            )
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-3 mb-4" },
          React.createElement(
            "div",
            { className: "stat-item" },
            React.createElement(
              "h3",
              { className: "display-4 mb-2" },
              "50K+"
            ),
            React.createElement(
              "p",
              { className: "mb-0" },
              "Reviews Written"
            )
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-3 mb-4" },
          React.createElement(
            "div",
            { className: "stat-item" },
            React.createElement(
              "h3",
              { className: "display-4 mb-2" },
              "4.8"
            ),
            React.createElement(
              "p",
              { className: "mb-0" },
              "Average Rating"
            )
          )
        )
      )
    ),
    React.createElement(
      "style",
      null,
      `.stat-item { animation: fadeInUp 0.6s ease-out; } @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`
    )
  );
}
