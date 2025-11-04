import React, {useState} from 'react';
import { searchMovies, searchRestaurants } from '../api';
import { Link } from 'react-router-dom';

export default function Search(){
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastQuery, setLastQuery] = useState('');
  const [searchType, setSearchType] = useState('movie');

  async function doSearch(e){
    e.preventDefault();
    const trimmedQuery = q.trim().replace(/^"+|"+$/g, '');
    if (!trimmedQuery) {
      alert(`Please enter a ${searchType} title to search`);
      return;
    }
    setLastQuery(trimmedQuery);
    setLoading(true);
    try{
      const data = searchType === 'movie' ? await searchMovies(trimmedQuery) : await searchRestaurants(trimmedQuery);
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
          <h2>Search {searchType === 'movie' ? 'Movies' : 'Restaurants'}</h2>
          <div className="mb-3">
            <div className="btn-group" role="group">
              <input type="radio" className="btn-check" name="searchType" id="movie" value="movie" checked={searchType === 'movie'} onChange={e=>setSearchType(e.target.value)} />
              <label className="btn btn-outline-primary" htmlFor="movie">Movies</label>
              <input type="radio" className="btn-check" name="searchType" id="restaurant" value="restaurant" checked={searchType === 'restaurant'} onChange={e=>setSearchType(e.target.value)} />
              <label className="btn btn-outline-primary" htmlFor="restaurant">Restaurants</label>
            </div>
          </div>
          <form onSubmit={doSearch}>
            <div className="input-group">
              <input className="form-control" value={q} onChange={e=>setQ(e.target.value)} placeholder={`${searchType === 'movie' ? 'Movie' : 'Restaurant'} title...`} required />
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
            </div>
          </form>
        </div>
        {loading && <div className="text-center">Loading...</div>}
        {!loading && results.length === 0 && lastQuery && <div className="text-center text-muted">No {searchType === 'movie' ? 'movies' : 'restaurants'} found for "{lastQuery}"</div>}
        <div className="row">
          {results.map(item=>(
            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={item.id}>
              <div className="card movie-card h-100">
                {searchType === 'movie' && item.poster_path ? (
                  <img src={`https://image.tmdb.org/t/p/w342${item.poster_path}`} className="card-img-top" alt={item.title} />
                ) : (
                  <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center text-white" style={{height: '300px'}}>
                    {searchType === 'movie' ? 'No Image' : item.cuisine}
                  </div>
                )}
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">
                    {searchType === 'movie' ?
                      (item.release_date ? new Date(item.release_date).getFullYear() : 'N/A') :
                      `${item.cuisine} • ${item.rating}⭐`
                    }
                  </p>
                  <Link to={`/${searchType}/${item.id}`} className="btn btn-primary btn-sm">Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
