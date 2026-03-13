import Link from "next/link";

export default function MovieCard({ movie }) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/no-poster.png"; // Fallback image if no poster

  return (
    <div className="movie-card">
      <Link
        href={`/movie/${movie.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img src={imageUrl} alt={movie.title} />
        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            ⭐ {movie.vote_average.toFixed(1)}
          </p>
        </div>
      </Link>
    </div>
  );
}
