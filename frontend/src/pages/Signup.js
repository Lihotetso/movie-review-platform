// src/pages/SignUp.js
import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase";  // ← correct path
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const google = new GoogleAuthProvider();

  const signup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const googleSignup = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, google);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return React.createElement(
    "div",
    {
      className: "d-flex align-items-center min-vh-100",
      style: {
        background:
          "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('https://images.unsplash.com/photo-1489599092549-46a75b81e3e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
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
          { className: "col-md-5 col-lg-4" },
          React.createElement(
            "div",
            { className: "card shadow-lg border-0", style: { animation: "fadeInUp .6s" } },
            React.createElement(
              "div",
              { className: "card-body p-5" },
              React.createElement(
                "div",
                { className: "text-center mb-4" },
                React.createElement("h2", { className: "text-primary" }, "MovieReview Hub"),
                React.createElement("p", { className: "text-muted" }, "Create your account")
              ),
              error && React.createElement("div", { className: "alert alert-danger" }, error),
              React.createElement(
                "form",
                { onSubmit: signup },
                React.createElement(
                  "div",
                  { className: "mb-3" },
                  React.createElement("label", { className: "form-label fw-bold" }, "Email"),
                  React.createElement("input", {
                    type: "email",
                    className: "form-control form-control-lg",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true,
                  })
                ),
                React.createElement(
                  "div",
                  { className: "mb-3" },
                  React.createElement("label", { className: "form-label fw-bold" }, "Password"),
                  React.createElement("input", {
                    type: "password",
                    className: "form-control form-control-lg",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    required: true,
                  })
                ),
                React.createElement(
                  "button",
                  {
                    type: "submit",
                    className: "btn btn-success btn-lg w-100",
                    disabled: loading,
                  },
                  loading ? "Creating…" : "Sign Up"
                )
              ),
              React.createElement("div", { className: "text-center my-3 text-muted" }, "or"),
              React.createElement(
                "button",
                {
                  onClick: googleSignup,
                  className: "btn btn-outline-danger btn-lg w-100",
                  disabled: loading,
                },
                "Continue with Google"
              ),
              React.createElement(
                "div",
                { className: "text-center mt-3" },
                React.createElement(
                  Link,
                  { to: "/profile", className: "text-decoration-none" },
                  "Already have an account? ",
                  React.createElement("strong", null, "Login")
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