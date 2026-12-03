import { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MovieStateContext, MovieDispatchContext } from '../App';
import Header from '../components/Header';
import Button from '../components/Button';
import MovieEditor from '../components/MovieEditor';
import NotFound from './NotFound';

const Edit = () => {
  const nav = useNavigate();
  const { id } = useParams();
  const data = useContext(MovieStateContext);
  const { onUpdate, onDelete } = useContext(MovieDispatchContext);
  const movie = data.find((item) => String(item.id) === id);
  if (!movie) return <NotFound />;

  const onSubmit = ({ createdDate, title, genreId, rating, content }) => {
    onUpdate(movie.id, createdDate, title, genreId, rating, content);
    nav('/', { replace: true });
  };
  const onClickDelete = () => {
    if (window.confirm('영화 기록을 삭제하시겠습니까?')) {
      onDelete(movie.id);
      nav('/', { replace: true });
    }
  };
  return <div><Header title="영화 기록 수정" leftChild={<Button text="< 뒤로" onClick={() => nav('/')} />}
    rightChild={<Button text="삭제" type="NEGATIVE" onClick={onClickDelete} />} />
    <MovieEditor key={movie.id} initData={movie} onSubmit={onSubmit} onCancel={() => nav('/')} />
  </div>;
};
export default Edit;
