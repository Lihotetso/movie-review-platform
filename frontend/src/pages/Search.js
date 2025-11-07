import React, {useState} from 'react';
import { searchMovies } from '../api';
import { Link } from 'react-router-dom';

export default function Search(){
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastQuery, setLastQuery] = useState('');

  async function doSearch(e){
    e.preventDefault();
    const trimmedQuery = q.trim().replace(/^"+|"+$/g, '');
    if (!trimmedQuery) {
      alert('Please enter a movie title to search');
      return;
    }
    setLastQuery(trimmedQuery);
    setLoading(true);
    try{
      const data = await searchMovies(trimmedQuery);
      setResults(data.results || []);
    }catch(err){
      console.error('Search error:', err);
      alert('Search failed. Please try again.');
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-form">
          <h2>Search Movies</h2>
          <form onSubmit={doSearch}>
            <div className="input-group">
              <input className="form-control" value={q} onChange={e=>setQ(e.target.value)} placeholder="Movie title..." required />
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
            </div>
          </form>
        </div>
        {loading && <div className="text-center">Loading...</div>}
        {!loading && results.length === 0 && lastQuery && <div className="text-center text-muted">No movies found for "{lastQuery}"</div>}
        <div className="row">
          {results.map(item=>(
            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={item.id}>
              <div className="card movie-card h-100">
                {item.poster_path ? (
                  <img src={`https://image.tmdb.org/t/p/w342${item.poster_path}`} className="card-img-top" alt={item.title} />
                ) : (
                  <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center text-white" style={{height: '300px'}}>
                    No Image
                  </div>
                )}
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">
                    {item.release_date ? new Date(item.release_date).getFullYear() : 'N/A'}
                  </p>
                  <Link to={`/movie/${item.id}`} className="btn btn-primary btn-sm">Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
