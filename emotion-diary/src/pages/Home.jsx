import { useState, useContext } from 'react';
import Header from '../components/Header';
import Button from '../components/Button';
import MovieList from '../components/MovieList';
import { MovieStateContext } from '../App';

const getMonthlyData = (pivotDate, data) => {
  const beginTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth(), 1).getTime();
  const endTime = new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1, 1).getTime();
  return data.filter((item) => item.createdDate >= beginTime && item.createdDate < endTime);
};

const Home = () => {
  const [pivotDate, setPivotDate] = useState(new Date());
  const data = useContext(MovieStateContext);

  const onIncreaseMonth = () => {
    setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1));
  };
  const onDecreaseMonth = () => {
    setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1));
  };
  const monthlyData = getMonthlyData(pivotDate, data);

  return (
    <div>
      <Header leftChild={<Button text="<" onClick={onDecreaseMonth} />}
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
        rightChild={<Button text=">" onClick={onIncreaseMonth} />} />
      <MovieList data={monthlyData} />
    </div>
  );
};
export default Home;
