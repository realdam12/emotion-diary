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

const reducer = (state, action) => {
  let nextState;
  switch (action.type) {
    case "INIT":
      return action.data
    case "CREATE":
      nextState = [action.data, ...state]
      break;
    case "UPDATE":
      nextState = state.map((item) =>
        String(item.id) == String(action.data.id) ?
          action.data : item
      )
      break;
    case "DELETE":
      nextState = state.filter(
        (item) => String(item.id) !== String(action.id)
      )
      break;

    default: return state
  }
  localStorage.setItem("movie",JSON.stringify(nextState))
  return nextState
}


function App() {
  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(4);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

    useEffect(() => {
    const storedData = localStorage.getItem('movie')

    if (!storedData) {
      localStorage.setItem('movie', JSON.stringify([]))
      setIsDataLoaded(true)
      return
    }
    const parsedData = JSON.parse(storedData)
    if (!Array.isArray(parsedData)) {
      setIsDataLoaded(false)
      true
    }
    let maxId = 0
    parsedData.forEach((item) => {
      if (Number(item.id) > maxId) {
        maxId = Number(item.id)
      }
    })
    idRef.current = maxId + 1;



    dispatch({
      type: "INIT",
      data: parsedData
    })
    setIsDataLoaded(true)
  }, [])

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
