export const genreList = [
  { id: 1, name: 'SF', icon: '🚀' },
  { id: 2, name: '로맨스', icon: '🎹' },
  { id: 3, name: '액션', icon: '💥' },
  { id: 4, name: '코미디', icon: '😄' },
  { id: 5, name: '드라마', icon: '🎭' },
];
export const getGenre = (genreId) => genreList.find((genre) => genre.id === Number(genreId)) || { name: '기타', icon: '🎬' };
