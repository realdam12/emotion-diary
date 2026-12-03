import { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MovieStateContext } from '../App';
import Header from '../components/Header';
import Button from '../components/Button';
import { getGenre } from '../util/getGenre';
import NotFound from './NotFound';

const Movie = () => {
  const nav = useNavigate();
  const { id } = useParams();
  const data = useContext(MovieStateContext);
  const movie = data.find((item) => String(item.id) === id);
  if (!movie) return <NotFound />;
  const genre = getGenre(movie.genreId);
  return <div><Header title="영화 상세 기록" leftChild={<Button text="< 뒤로" onClick={() => nav('/')} />}
    rightChild={<Button text="수정" onClick={() => nav(`/edit/${id}`)} />} />
    <article className="movie-detail">
      <div className={`detail-icon bg-${movie.genreId}`}>{genre.icon} <small>{genre.name}</small></div>
      <h1>{movie.title}</h1>
      <p>{new Date(movie.createdDate).toLocaleDateString('ko-KR')}</p>
      <div className="rating" aria-label={`${movie.rating}점 / 5점`}>{'★'.repeat(movie.rating)}{'☆'.repeat(5 - movie.rating)}</div>
      <h2>감상평</h2><p className="review">{movie.content || '작성한 감상평이 없습니다.'}</p>
    </article>
  </div>;
};
export default Movie;
