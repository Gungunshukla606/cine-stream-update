import MovieCard from "@/components/MovieCard";

export default async function SearchPage({ searchParams }) {
  // Next.js 15 mein searchParams ko await karna padta hai
  const params = await searchParams;
  const query = params.q;

  const API_KEY = "2ca9c2a7ac0af5c2f31690d04604a995";

  // URL encoding zaroori hai agar user search mein space daale (e.g. "Iron Man")
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
  );

  const data = await res.json();
  const movies = data.results || []; // Agar results na milein toh empty array

  return (
    <div className="container">
      <h1 style={{ margin: "20px 0", color: "white" }}>
        Results for: <span style={{ color: "#e50914" }}>{query}</span>
      </h1>

      {movies.length > 0 ? (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p style={{ color: "gray" }}>No movies found for this search.</p>
      )}
    </div>
  );
}
