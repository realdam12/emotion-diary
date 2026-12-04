import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
const NotFound = () => {
  const nav = useNavigate();
  return <div className="empty"><p>영화 기록 또는 페이지를 찾을 수 없습니다.</p><Button text="홈으로" onClick={() => nav('/')} /></div>;
};
export default NotFound;
