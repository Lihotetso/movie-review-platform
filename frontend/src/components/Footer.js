import React from "react";

export default function Footer() {
  return React.createElement(
    "footer",
    { className: "bg-dark text-white py-4 mt-5" },
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "row" },
        React.createElement(
          "div",
          { className: "col-md-6" },
          React.createElement(
            "h5",
            null,
            "MovieReview Hub"
          ),
          React.createElement(
            "p",
            { className: "mb-0 text-muted" },
            "Your ultimate destination for movie reviews and discussions."
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-3" },
          React.createElement(
            "h6",
            null,
            "Quick Links"
          ),
          React.createElement(
            "ul",
            { className: "list-unstyled" },
            React.createElement(
              "li",
              null,
              React.createElement(
                "a",
                { href: "#", className: "text-muted text-decoration-none" },
                "About Us"
              )
            ),
            React.createElement(
              "li",
              null,
              React.createElement(
                "a",
                { href: "#", className: "text-muted text-decoration-none" },
                "Contact"
              )
            ),
            React.createElement(
              "li",
              null,
              React.createElement(
                "a",
                { href: "#", className: "text-muted text-decoration-none" },
                "Privacy Policy"
              )
            )
          )
        ),
        React.createElement(
          "div",
          { className: "col-md-3" },
          React.createElement(
            "h6",
            null,
            "Follow Us"
          ),
          React.createElement(
            "div",
            { className: "d-flex gap-3" },
            React.createElement(
              "a",
              { href: "#", className: "text-muted" },
              React.createElement("i", { className: "fab fa-facebook-f" })
            ),
            React.createElement(
              "a",
              { href: "#", className: "text-muted" },
              React.createElement("i", { className: "fab fa-twitter" })
            ),
            React.createElement(
              "a",
              { href: "#", className: "text-muted" },
              React.createElement("i", { className: "fab fa-instagram" })
            )
          )
        )
      ),
      React.createElement("hr", { className: "my-4" }),
      React.createElement(
        "div",
        { className: "text-center text-muted" },
        React.createElement(
          "small",
          null,
          "© 2024 MovieReview Hub. All rights reserved."
        )
      )
    )
  );
}
