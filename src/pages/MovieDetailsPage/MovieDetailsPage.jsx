import {
  useParams,
  NavLink,
  useLocation,
  Link,
  Outlet,
} from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { fetchMovie } from "../../api-service/api-service";
import styles from './MovieDetailsPage.module.css'

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [error, setError] = useState(null);

  const location = useLocation();
  const goBackRef = useRef(location.state ?? "/movies")

  useEffect(() => {
    const getMovie = async () => {
      setIsloading(true);
      try {
        const data = await fetchMovie(movieId);
        setMovie(data);
      } catch (err) {
        console.log(err);
        setError("Error");
      } finally {
        setIsloading(false);
      }
    };
    if (movieId) {
      getMovie();
    }
  }, [movieId]);

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong...</p>}
      {movie && (
        <div>
          <Link to={goBackRef.current} className={styles.btnGoback}>Go back</Link>
          <section className={styles.movieSection}>
            <img
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt={movie.title}
            />
            <div className={styles.content}>
              <h1>{movie.title}</h1>
              <p>User Score: {movie.popularity}</p>

              <h2>Overview</h2>
              <p>{movie.overview}</p>
              <h3>Genres</h3>
              <ul className={styles.genresList}>
                {movie.genres.map(({ id, name }) => (
                  <li key={id}>{name}</li>
                ))}
              </ul>
            </div>
          </section>

          <div className={styles.additional}>
            <p>Additional information</p>
            <ul>
              <li>
                <NavLink to="cast">Cast</NavLink>
              </li>
              <li>
                <NavLink to="reviews">Reviews</NavLink>
              </li>
            </ul>
          
          </div>
            <Outlet />
        </div>
      )}
    </div>
  );
}
