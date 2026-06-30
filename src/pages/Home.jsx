import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMG_URL = 'https://image.tmdb.org/t/p/w500'

function Home() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const navigate = useNavigate()

  const searchMovies = async () => {
    if (!query.trim()) return
    const res = await axios.get(`${BASE_URL}/search/movie`, {
      params: { api_key: API_KEY, query, language: 'es-ES' }
    })
    setMovies(res.data.results)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') searchMovies()
  }

  return (
    <div className="container">
      <h1>🎬 Movie App</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar película..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={searchMovies}>Buscar</button>
      </div>

      <div className="movies-grid">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <img
              src={movie.poster_path ? `${IMG_URL}${movie.poster_path}` : 'https://via.placeholder.com/180x270?text=Sin+imagen'}
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
            <p>⭐ {movie.vote_average?.toFixed(1)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home