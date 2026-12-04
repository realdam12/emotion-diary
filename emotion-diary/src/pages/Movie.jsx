import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Button from '../components/Button';
import MovieViewer from '../components/MovieViewer';
import useMovie from '../hooks/useMovie';
import { getDateString } from '../util/getDate';
import NotFound from './Notfound';

export default function Movie() {
  const nav = useNavigate();
  const { id } = useParams();
  const movie = useMovie(id);
  if (!movie) return <NotFound />;

  return (
    <div>
      <Header
        title={getDateString(movie.createdDate)}
        leftChild={<Button text="< 뒤로" onClick={() => nav('/')} />}
        rightChild={<Button text="수정" type="POSITIVE" onClick={() => nav(`/edit/${id}`)} />}
      />
      <MovieViewer movie={movie} />
    </div>
  );
}
