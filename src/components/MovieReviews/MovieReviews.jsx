import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchReviews } from "../../api-service/api-service";
import style from './MovieReviews.module.css'

export default function MovieReviews() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false)

  const { movieId } = useParams();

  useEffect(() => {
    const getReviews = async () => {
      setIsLoading(true)
      try {
        const data = await fetchReviews(movieId);
       setReviews(data)
      } catch (err) {
        console.log(err);
      }finally{
        setIsLoading(false)
      }
    };
    if (movieId) {
      getReviews();
    }
  }, [movieId]);

  return (
    <div>
      {(reviews.length === 0 && !isLoading) && <p>We don't have any reviews for this movie</p>}
      {reviews.length > 0 && (
        <ul>
          {reviews.map(({ author, id, content }) => (
            <li key={id}>
              <p className={style.title}>{author}</p>
              <p>{content}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
