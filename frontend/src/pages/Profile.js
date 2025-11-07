// src/pages/Profile.js
import React, { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate, Link } from "react-router-dom";
import MyReviews from "../components/MyReviews";

const GoogleIcon = () => (
  React.createElement(
    "svg",
    {
      viewBox: "0 0 24 24",
      xmlns: "http://www.w3.org/2000/svg",
      width: "20",
      height: "20"
    },
    React.createElement("path", {
      d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
      fill: "#4285F4"
    }),
    React.createElement("path", {
      d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
      fill: "#34A853"
    }),
    React.createElement("path", {
      d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
      fill: "#FBBC05"
    }),
    React.createElement("path", {
      d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
      fill: "#EA4335"
    })
  )
);

const GoogleButton = ({ onClick }) => (
  React.createElement(
    "button",
    {
      onClick: onClick,
      className: "btn google-btn w-100 mb-4",
      type: "button",
      "aria-label": "Sign in with Google"
    },
    React.createElement(GoogleIcon),
    React.createElement("span", { className: "ms-2" }, "Continue with Google")
  )
);

export default function Profile() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();
  const google = new GoogleAuthProvider();

  useEffect(() => {
    if (user) {
      // User is logged in, stay on profile page to show MyReviews
    }
  }, [user, navigate]);

  if (loading) {
    return React.createElement("p", null, "Loading…");
  }

  if (user) {
    return React.createElement(
      "div",
      { className: "container py-5" },
      React.createElement(
        "style",
        null,
        `
          .profile-hero-wrap { background: linear-gradient(90deg,#f8fbff,#ffffff); padding: 24px; border-radius: 12px; box-shadow: 0 8px 24px rgba(15,23,42,0.06); }
          .profile-hero { display:flex; align-items:center; justify-content:space-between; gap:16px }
          .profile-left { display:flex; align-items:center; gap:16px }
          .avatar { width:72px; height:72px; border-radius:50%; background:#0d6efd; display:flex; align-items:center; justify-content:center; color:white; font-weight:700; font-size:20px }
          .profile-greeting { margin:0 }
          .profile-sub { margin:0; color:#6c757d }
          .hero-actions .btn { min-width:140px }
        `
      ),
      React.createElement(
        "div",
        { className: "profile-hero-wrap mb-4" },
        React.createElement(
          "div",
          { className: "profile-hero" },
          React.createElement(
            "div",
            { className: "profile-left" },
            React.createElement(
              "div",
              { className: "avatar" },
              (user.displayName || user.email || "U").charAt(0).toUpperCase()
            ),
            React.createElement(
              "div",
              null,
              React.createElement(
                "h2",
                { className: "profile-greeting" },
                `Welcome, ${user.displayName || user.email}`
              ),
              React.createElement(
                "p",
                { className: "profile-sub" },
                "Manage and view all your movie reviews in one place."
              )
            )
          ),
          null
        )
      ),
      React.createElement(MyReviews, { showIntro: false })
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const googleSignIn = async () => {
    try {
      await signInWithPopup(auth, google);
    } catch (err) {
      setError(err.message);
    }
  };

  return React.createElement(
    "div",
    { className: "min-vh-100 bg-light py-5" },
    React.createElement(
      "style",
      null,
      `
        .auth-card {
          border: none;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        .auth-input {
          border-radius: 8px;
          padding: 12px;
          border: 2px solid #e9ecef;
          transition: border-color 0.2s;
        }
        .auth-input:focus {
          border-color: #007bff;
          box-shadow: none;
        }
        .brand-title {
          color: #2c3e50;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .auth-btn {
          padding: 12px;
          border-radius: 8px;
          font-weight: 600;
          transition: transform 0.1s;
        }
        .auth-btn:active {
          transform: scale(0.98);
        }
        .google-btn {
          background: white;
          color: #333;
          border: 1px solid #dadce0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-weight: 500;
          font-size: 15px;
          height: 48px;
          padding: 0 24px;
          border-radius: 24px;
          transition: all 0.2s ease-in-out;
          box-shadow: 0 1px 3px rgba(0,0,0,0.08);
        }
        .google-btn:hover {
          background: #f8f9fa;
          box-shadow: 0 2px 6px rgba(0,0,0,0.12);
          transform: translateY(-1px);
        }
        .google-btn:active {
          background: #f1f3f4;
          box-shadow: 0 1px 3px rgba(0,0,0,0.08);
          transform: translateY(0);
        }
        .divider {
          display: flex;
          align-items: center;
          text-align: center;
          color: #6c757d;
          font-size: 0.9rem;
          margin: 1.5rem 0;
        }
        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          border-bottom: 2px solid #e9ecef;
        }
        .divider span {
          padding: 0 1rem;
        }
      `
    ),
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        "div",
        { className: "row justify-content-center" },
        React.createElement(
          "div",
          { className: "col-md-6 col-lg-4" },
          React.createElement(
            "div",
            { className: "text-center mb-4" },
            React.createElement(
              "h2",
              { className: "brand-title mb-1" },
              "🎬 MovieReview Hub"
            ),
            React.createElement(
              "p",
              { className: "text-muted" },
              isSignup ? "Create your account" : "Welcome back"
            )
          ),
          React.createElement(
            "div",
            { className: "card auth-card" },
            React.createElement(
              "div",
              { className: "card-body p-4" },
              error && React.createElement(
                "div",
                { className: "alert alert-danger d-flex align-items-center", role: "alert" },
                React.createElement(
                  "svg",
                  {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "16",
                    height: "16",
                    fill: "currentColor",
                    className: "bi bi-exclamation-circle-fill me-2",
                    viewBox: "0 0 16 16",
                  },
                  React.createElement("path", {
                    d: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
                  })
                ),
                error
              ),
              React.createElement(GoogleButton, { onClick: googleSignIn }),
              React.createElement(
                "div",
                { className: "divider" },
                React.createElement("span", null, "or")
              ),
              React.createElement(
                "form",
                { onSubmit: submit },
                React.createElement(
                  "div",
                  { className: "mb-3" },
                  React.createElement("input", {
                    type: "email",
                    placeholder: "Email address",
                    className: "form-control auth-input",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    required: true
                  })
                ),
                React.createElement(
                  "div",
                  { className: "mb-4" },
                  React.createElement("input", {
                    type: "password",
                    placeholder: "Password",
                    className: "form-control auth-input",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    required: true
                  })
                ),
                React.createElement(
                  "button",
                  {
                    type: "submit",
                    className: "btn btn-primary auth-btn w-100 mb-3"
                  },
                  isSignup ? "Create Account" : "Sign In"
                )
              ),
              React.createElement(
                "div",
                { className: "text-center" },
                React.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: () => setIsSignup(!isSignup),
                    className: "btn btn-link text-decoration-none"
                  },
                  isSignup ? "Already have an account? Sign in" : "New here? Create account"
                )
              )
            )
          )
        )
      )
    )
  );
}