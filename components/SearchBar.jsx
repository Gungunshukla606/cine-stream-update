"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Debounce Logic: 500ms tak wait karega jab tak user type karna band na kare
    const delayDebounceFn = setTimeout(() => {
      if (query.trim()) {
        router.push(`/search?q=${query}`);
      } else if (query === "") {
        router.push("/"); // Agar empty ho jaye toh wapas home par
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query, router]);

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search movies, actors..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
    </div>
  );
}
