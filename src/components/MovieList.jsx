import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieList.css';
import MovieItem from './MovieItem';
import Button from './Button';

const MovieList = ({ data }) => {
  const nav = useNavigate();
  const [sortType, setSortType] = useState('latest');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const sortedData = data.filter(({ title, content }) =>
    [title, content].some(text => (text ?? '').toLowerCase().includes(query))
  ).sort((a, b) => {
    if (sortType === 'oldest') return a.createdDate - b.createdDate;
    if (sortType === 'rating') return b.rating - a.rating;
    if (sortType === 'ratinglow') return a.rating - b.rating;
    return b.createdDate - a.createdDate;
  });

  return (
    <div className="MovieList">
      <div className="menu-bar">
        <select aria-label="정렬" value={sortType} onChange={(e) => setSortType(e.target.value)}>
          <option value="latest">최신순</option>
          <option value="oldest">오래된순</option>
          <option value="rating">별점 높은순</option>
          <option value="ratinglow">별점 낮은순</option>
        </select>
        
        <Button text="+ 새 영화 기록" type="DARK" onClick={() => nav('/new')} />
      </div>
      <input className="movie-search" type="search" aria-label="기록 검색하기"
        placeholder="기록 검색하기" value={search}
        onChange={event => setSearch(event.target.value)} />
      <div className="list-wrapper">
        {sortedData.length === 0 && <p className="empty">{query ? '일치하는 영화 기록이 없습니다.' : '이번 달에 기록한 영화가 없습니다.'}</p>}
        {sortedData.map((item) => <MovieItem key={item.id} {...item} />)}
      </div>
    </div>
  );
};
export default MovieList;
