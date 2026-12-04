import { getGenre } from '../util/getGenre';

export default function MovieViewer({ movie }) {
  const genre = getGenre(movie.genreId);
  return (
    <article className="movie-detail">
      <div className={`detail-icon bg-${movie.genreId}`}>{genre.icon} <small>{genre.name}</small></div>
      <h1>{movie.title}</h1>
      <div className="rating" aria-label={`${movie.rating}점 / 5점`}>{'★'.repeat(movie.rating)}{'☆'.repeat(5 - movie.rating)}</div>
      <h2>감상평</h2><p className="review">{movie.content || '작성한 감상평이 없습니다.'}</p>
    </article>
  );
}
