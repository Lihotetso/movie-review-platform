# Setup & Run (Local)

## 1. Backend
- Go to `backend/`
- Copy `.env.example` to `.env` and set `TMDB_API_KEY`
- Install: `npm install`
- Start: `npm run dev` (uses nodemon) or `npm start` (production)

Backend endpoints:
- `GET /api/search?query=...` - search movies (proxied to TMDB)
- `GET /api/movie/:id` - movie details (TMDB)
- No review persistence in backend; reviews are saved directly to Firestore from frontend.

## 2. Frontend
- Go to `frontend/`
- Create `.env` based on `.env.example` values for Firebase (REACT_APP_*)
- Install: `npm install`
- Start: `npm start`

Pages:
- `/` Home
- `/search` Search movies
- `/movie/:id` Movie details + reviews
- `/add-review/:id` Add review for movie
- `/edit-review/:reviewId` Edit review
- `/profile` Login / Profile

## 3. Firebase
- Create a Firebase project
- Enable Firestore (in test or locked rules as you prefer)
- Enable Email/Password authentication
- Obtain config and put values in frontend `.env`

## 4. Deploy to Firebase Hosting (optional)
- Install Firebase CLI
- Build frontend: `npm run build` in `frontend/`
- Configure hosting and functions (if you want to deploy backend as Cloud Functions)
- See `firebase.json` included for an example.

