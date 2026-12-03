import { useNavigate } from 'react-router-dom';
import './MovieItem.css';
import Button from './Button';
import { getGenre } from '../util/getGenre';

const MovieItem = ({ id, genreId, createdDate, title, rating, content }) => {
  const nav = useNavigate();
  const genre = getGenre(genreId);
  return (
    <div className="MovieItem">
      <button type="button" className={`img-section bg-${genreId}`} onClick={() => nav(`/movie/${id}`)}>
        <span>{genre.icon}</span><small>{genre.name}</small>
      </button>
      <button type="button" className="info-section" onClick={() => nav(`/movie/${id}`)}>
        <div className="movie-title">{title}</div>
        <div className="created-date">{new Date(createdDate).toLocaleDateString('ko-KR')}</div>
        <div className="rating" aria-label={`${rating}점 / 5점`}>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</div>
        <div className="content">{content}</div>
      </button>
      <div className="button-section"><Button text="수정하기" onClick={() => nav(`/edit/${id}`)} /></div>
    </div>
  );
};
export default MovieItem;
