import {  useState } from "react";
import { useSearchParams } from "react-router";
import MovieList from "../../components/MovieList/MovieList";
import { searchMovies} from "../../api-service/api-service";
import styles from "./MoviePage.module.css"

export default function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [error, setError] = useState(null);

  const searchValue = searchParams.get("query") ?? "";

  const handleChange = ({target : {value}}) => {
  setSearchParams((prev)=>{
    const next = new URLSearchParams(prev)

    if(!value){
        next.delete("query")
    }else{
        next.set("query", value)
       }
       return next
  })
    
  };

const handleSubmit = async e =>{
e.preventDefault()
if(!searchValue)return;
try{
    setIsloading(true)
const movies = await searchMovies(searchValue)
setMovies(movies)
}catch(err){
    console.log(err)
    setError("error")
}finally{
  setIsloading(false)
}

} 
  return (
    <>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <input type="text" value={searchValue} onChange={handleChange} className={styles.input} />
        <button type="submit" className={styles.btn}>
          search
        </button>
      </form>
      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong. Please, try again</p>}
      {movies.length > 0 && <MovieList movies={movies} />}
    </>
  );
}
