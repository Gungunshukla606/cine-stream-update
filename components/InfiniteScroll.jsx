"use client";
import { useState, useEffect } from "react";
import MovieCard from "./MovieCard";
import { useInView } from "react-intersection-observer"; // npx install react-intersection-observer

export default function InfiniteScroll({ initialMovies }) {
  const [movies, setMovies] = useState(initialMovies);
  const [page, setPage] = useState(2);
  const { ref, inView } = useInView();

  const loadMoreMovies = async () => {
    const API_KEY = "2ca9c2a7ac0af5c2f31690d04604a995";
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`,
    );
    const newMovies = await res.json();
    setMovies([...movies, ...newMovies.results]);
    setPage(page + 1);
  };

  useEffect(() => {
    if (inView) {
      loadMoreMovies();
    }
  }, [inView]);

  return (
    <>
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <MovieCard key={`${movie.id}-${index}`} movie={movie} />
        ))}
      </div>
      {/* Ye div trigger point hai, jaise hi ye screen par aayega, loadMoreMovies chalega */}
      <div
        ref={ref}
        style={{ height: "100px", textAlign: "center", padding: "20px" }}
      >
        Loading more...
      </div>
    </>
  );
}
