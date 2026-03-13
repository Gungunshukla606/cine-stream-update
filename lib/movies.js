export async function getMovies(page = 1) {
  const API_KEY = "2ca9c2a7ac0af5c2f31690d04604a995";
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`,
  );
  const data = await res.json();
  return data.results;
}
