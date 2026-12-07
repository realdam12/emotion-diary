import { useParams } from 'react-router-dom';

const Diary = () => {
  const params = useParams(); // URL의 매개변수를 가져옴
  console.log(params); 

  return (
    <div>
      {params.id}번 페이지
    </div>
  );
};

export default Diary;
