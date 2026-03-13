import { getMovies } from "@/lib/movies";
import SearchBar from "@/components/SearchBar";
import InfiniteScroll from "@/components/InfiniteScroll";

export default async function HomePage() {
  const initialMovies = await getMovies(1);

  return (
    <div className="container">
      <header>
        <h1 className="logo">CINE-STREAM</h1>
        <SearchBar />
      </header>

      <section>
        <h2 className="section-title">Trending Now</h2>
        <InfiniteScroll initialMovies={initialMovies} />
      </section>
    </div>
  );
}
