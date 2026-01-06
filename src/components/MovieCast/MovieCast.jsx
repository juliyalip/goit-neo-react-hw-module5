import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchCast } from "../../api-service/api-service";

export default function MovieCast() {
  const { movieId } = useParams();

  const [cast, setCast] = useState([]);
  const [isLoading, setIsloading] = useState(false)
  useEffect(() => {
    const getCast = async () => {
        setIsloading(true)
      try {
        const{ cast }= await fetchCast(movieId);
        setCast(cast?.slice(0, 3));
      } catch (err) {
        console.log(err);
      }finally{
        setIsloading(false)
      }
    };
    if (movieId) {
      getCast();
    }
  }, [movieId]);

  return (
    <div>
        {isLoading && <p>Loading...</p>}
      {cast.length > 0 && (
        <ul>
          {cast.map(({ profile_path, id, character, name }) => (
            <li key={id}>
              <img src={`https://image.tmdb.org/t/p/original/${profile_path}`} alt={name} width={150} />
              <p>{name}</p>
              <p>Charakter: {character}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
