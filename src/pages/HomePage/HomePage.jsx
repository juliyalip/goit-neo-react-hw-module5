import { useState, useEffect } from "react";
import { fetchTrendingMovies } from "../../api-service/api-service";
import MovieList from "../../components/MovieList/MovieList";
import style from "./HomePage.module.css";

export default function HomePage() {
  const [movies, setState] = useState([]);

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchTrendingMovies();
      setState(data);
    };
    getMovies();
  }, []);
  return (
    <div>
      <h1 className={style.title}>Trending today</h1>
      <MovieList movies={movies} />
    </div>
  );
}
