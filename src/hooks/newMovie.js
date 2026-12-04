import { useContext } from 'react';
import { MovieStateContext } from '../App';

export default function useMovie(id) {
  const movies = useContext(MovieStateContext);

  return movies.find((movie) => String(movie.id) === String(id));
}