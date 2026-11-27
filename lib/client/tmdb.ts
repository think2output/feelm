// 서버는 TMDB 이미지 경로(`/abc.jpg`)만 보낸다. 화면이 쓰는 크기에 맞춰 주소 앞부분을 붙인다 (types/api.ts C7).
// 크기 이름은 TMDB가 정해 둔 것만 쓸 수 있다: 포스터 w342·w500, 스틸컷 w780, 로고 w92
type Size = "w92" | "w342" | "w500" | "w780";

export function tmdbImage(path: string, size: Size) {
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
