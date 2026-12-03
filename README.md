# MovieLog - 나만의 영화 기록장

감정일기장과 같은 React 학습용 구조를 이용한 영화 기록 프로젝트입니다.

## 실행
Node.js 20 이상 환경(22 권장)에서 압축을 풀고 프로젝트 폴더로 이동합니다.

```bash
npm install
npm run dev
```

터미널에 출력된 Local 주소를 브라우저에서 엽니다.

## 기능
- 월별 영화 목록 및 최신순/오래된순/별점순 정렬
- 관람 날짜, 영화 제목, 장르, 별점, 감상평 등록
- 상세 조회, 수정 및 삭제
- localStorage를 통한 브라우저 내 저장 (서버/로그인 없음)

## 학습 순서
1. `App.jsx`: useReducer, Context, CRUD
2. `pages/Home.jsx`: useContext, 월별 필터
3. `components/MovieList.jsx`, `MovieItem.jsx`: 정렬, props, 라우팅
4. `components/MovieEditor.jsx`: 입력 상태 관리
5. `pages/New.jsx`, `Edit.jsx`, `Movie.jsx`: 등록/수정/상세

`createdDate`는 숫자 타임스탬프이며, 출력 시 `toLocaleDateString()`을 호출합니다. 장르 아이콘은 이모지로 외부 이미지가 필요하지 않습니다. 처음 방문하면 현재 달의 예시 영화 3개가 표시됩니다. 저장 데이터는 같은 브라우저/사이트 주소에서 유지됩니다.
