require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const TMDB_KEY = process.env.TMDB_API_KEY;
if(!TMDB_KEY){
  console.warn("Warning: TMDB_API_KEY not set. Set it in backend/.env");
}

const TMDB_BASE = "https://api.themoviedb.org/3";

app.get('/api/search', async (req, res) => {
  const q = req.query.query || '';
  try{
    const resp = await axios.get(`${TMDB_BASE}/search/movie`, {
      params: { api_key: TMDB_KEY, query: q }
    });
    res.json(resp.data);
  }catch(err){
    console.error(err.message);
    res.status(500).json({ error: 'Failed to search movies' });
  }
});

app.get('/api/movie/:id', async (req, res) => {
  const id = req.params.id;
  try{
    const resp = await axios.get(`${TMDB_BASE}/movie/${id}`, {
      params: { api_key: TMDB_KEY }
    });
    res.json(resp.data);
  }catch(err){
    console.error(err.message);
    res.status(500).json({ error: 'Failed to fetch movie' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
