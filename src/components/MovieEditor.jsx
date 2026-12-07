import { useState } from 'react';
import Button from './Button';
import { genreList } from '../util/getGenre';
import { getDateString, getTimestamp } from '../util/getDate';
import './MovieEditor.css';

const MovieEditor = ({ initData, onSubmit, onCancel }) => {
  const [input, setInput] = useState(initData || {
    createdDate: Date.now(), title: '', genreId: 1, rating: 3, content: ''
  });

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: name === 'createdDate' ? getTimestamp(value) : name === 'genreId' || name === 'rating' ? Number(value) : value });
  };
  const onClickSubmit = (e) => {
    e.preventDefault();
    if (!input.title.trim() || !Number.isFinite(input.createdDate)) return;
    onSubmit({ ...input, title: input.title.trim() });
  };

  return (
    <form className="MovieEditor" onSubmit={onClickSubmit}>
      <label>관람 날짜<input required type="date" name="createdDate" value={Number.isFinite(input.createdDate) ? getDateString(input.createdDate) : ''} onChange={onChangeInput} /></label>

      <label>영화 제목<input required name="title" placeholder="영화 제목을 입력하세요" value={input.title} onChange={onChangeInput} /></label>
      <label>장르<select name="genreId" value={input.genreId} onChange={onChangeInput}>

        {genreList.map((genre) => <option key={genre.id} value={genre.id}>{genre.icon} {genre.name}</option>)}
      </select></label>

      <fieldset><legend>별점</legend><div className="stars">
        {[1, 2, 3, 4, 5].map((score) => <button type="button" key={score} aria-label={`${score}점`} aria-pressed={input.rating === score}
          className={score <= input.rating ? 'selected' : ''} onClick={() => setInput({ ...input, rating: score })}>{score <= input.rating ? '★' : '☆'}</button>)}
      </div></fieldset>
      
      <label>감상평<textarea name="content" value={input.content} placeholder="영화를 보고 느낀 점을 기록해 보세요." onChange={onChangeInput} /></label>
      <div className="editor-buttons"><Button text="취소하기" onClick={onCancel} /><button className="Button POSITIVE" type="submit">저장하기</button></div>
    </form>
  );
};
export default MovieEditor;
