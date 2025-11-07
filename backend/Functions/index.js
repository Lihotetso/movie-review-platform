// backend/functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");
const axios = require("axios");

admin.initializeApp();
const app = express();
app.use(cors({ origin: true }));

// TMDB Proxy
app.get("/tmdb/:path", async (req, res) => {
  const { path } = req.params;
  const url = `https://api.themoviedb.org/3/${path}`;
  try {
    const resp = await axios.get(url, {
      params: { ...req.query, api_key: functions.config().tmdb.key },
    });
    res.json(resp.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Secure Reviews API
const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = await admin.auth().verifyIdToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

app.use("/reviews", auth);
app.get("/reviews", async (req, res) => {
  const snap = await admin.firestore().collection("reviews").orderBy("createdAt", "desc").limit(50).get();
  const reviews = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  res.json(reviews);
});

app.post("/reviews", async (req, res) => {
  const review = {
    ...req.body,
    userId: req.user.uid,
    userEmail: req.user.email,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };
  const doc = await admin.firestore().collection("reviews").add(review);
  res.json({ id: doc.id, ...review });
});

exports.api = functions.https.onRequest(app);
