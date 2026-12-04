import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MovieDispatchContext } from '../App';
import Header from '../components/Header';
import Button from '../components/Button';
import MovieEditor from '../components/MovieEditor';

const New = () => {
  const nav = useNavigate();
  const { onCreate } = useContext(MovieDispatchContext);
  const onSubmit = ({ createdDate, title, genreId, rating, content }) => {
    onCreate(createdDate, title, genreId, rating, content);
    nav('/', { replace: true });
  };
  return <div><Header title="새 영화 기록" leftChild={<Button text="< 뒤로" onClick={() => nav('/')} />} />
    <MovieEditor onSubmit={onSubmit} onCancel={() => nav('/')} />
  </div>;
};
export default New;
