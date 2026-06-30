import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMG_URL = 'https://image.tmdb.org/t/p/w500'

function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    axios.get(`${BASE_URL}/movie/${id}`, {
      params: { api_key: API_KEY, language: 'es-ES' }
    }).then(res => setMovie(res.data))
  }, [id])

  if (!movie) return <div className="container">Cargando...</div>

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem', background: '#e50914', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
        ← Volver
      </button>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <img
          src={movie.poster_path ? `${IMG_URL}${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=Sin+imagen'}
          alt={movie.title}
          style={{ borderRadius: '8px', width: '300px' }}
        />

        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{movie.title}</h2>
          <p style={{ color: '#aaa', marginBottom: '1rem' }}>{movie.release_date?.slice(0, 4)} · {movie.runtime} min</p>
          <p style={{ marginBottom: '1rem' }}>⭐ {movie.vote_average?.toFixed(1)} / 10</p>
          <p style={{ marginBottom: '1rem', color: '#ccc' }}>
            {movie.genres?.map(g => g.name).join(', ')}
          </p>
          <p style={{ lineHeight: '1.6', color: '#ddd' }}>{movie.overview}</p>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail