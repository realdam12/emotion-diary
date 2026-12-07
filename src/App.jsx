import './App.css';
import { Routes, Route } from 'react-router-dom';
import { createContext, useEffect, useReducer, useRef, useState } from 'react';
import ThemeToggle from './components/ThemeToggle';
import Home from './pages/Home';
import New from './pages/New';
import Edit from './pages/Edit';
import Movie from './pages/Movie';
import NotFound from './pages/Notfound';

export const MovieStateContext = createContext();
export const MovieDispatchContext = createContext();

const now = new Date();
const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
const mockData = [
  { id: 1, createdDate: now.getTime(), title: '인터스텔라', genreId: 1, rating: 5, content: '우주와 가족에 대한 여운이 남는 영화' },
  { id: 2, createdDate: firstDay, title: '라라랜드', genreId: 2, rating: 4, content: '음악과 영상미가 정말 좋았다.' },
  { id: 3, createdDate: firstDay, title: '인셉션', genreId: 1, rating: 5, content: '다시 한번 보고 싶은 영화' },
];

const reducer = (state, action) => {
  switch (action.type) {
    case 'INIT':
      return action.data;
    case 'CREATE':
      return [action.data, ...state];
    case 'UPDATE':
      return state.map((item) => String(item.id) === String(action.data.id) ? action.data : item);
    case 'DELETE':
      return state.filter((item) => String(item.id) !== String(action.data.id));
    default:
      return state;
  }
};

function App() {
  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(4);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    let initialData = mockData;
    try {
      const saved = localStorage.getItem('movie-log-data');
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) initialData = parsed;
      }
    } catch (error) {
      console.warn('저장된 데이터를 불러오지 못했습니다.', error);
    }
    idRef.current = Math.max(0, ...initialData.map((item) => item.id)) + 1;
    dispatch({ type: 'INIT', data: initialData });
    setIsDataLoaded(true);
  }, []);

  useEffect(() => {
    if (!isDataLoaded) return;
    try {
      localStorage.setItem('movie-log-data', JSON.stringify(data));
    } catch (error) {
      console.warn('영화 기록을 저장하지 못했습니다.', error);
    }
  }, [data, isDataLoaded]);

  const onCreate = (createdDate, title, genreId, rating, content) => {
    dispatch({ type: 'CREATE', data: { id: idRef.current++, createdDate, title, genreId, rating, content } });
  };

  const onUpdate = (id, createdDate, title, genreId, rating, content) => {
    dispatch({ type: 'UPDATE', data: { id, createdDate, title, genreId, rating, content } });
  };

  const onDelete = (id) => {
    dispatch({ type: 'DELETE', data: { id } });
  };

  if (!isDataLoaded) return <div>데이터를 불러오는 중입니다.</div>;

  return (
    <MovieStateContext.Provider value={data}>
      <MovieDispatchContext.Provider value={{ onCreate, onUpdate, onDelete }}>
        <div className="App">
          <div className="brand"><span>🎬 MovieLog</span><small>나만의 영화와 감상평을 기록하는 공간</small><ThemeToggle /></div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<New />} />
            <Route path="/edit/:id" element={<Edit />} />
            <Route path="/movie/:id" element={<Movie />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </MovieDispatchContext.Provider>
    </MovieStateContext.Provider>
  );
}
export default App;
