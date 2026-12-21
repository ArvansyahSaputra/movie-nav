import { useEffect, useState } from "react";
import { tmdb } from "./lib/tmdb";
import Navbar from "./components/ui/Navbar";
import MovieCard from "./components/ui/CardMovie";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    tmdb("tv/popular").then((data) => setItems(data.results));
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-neutral-900 p-6">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(176px,1fr))] gap-4">
          {items.map((item, i) => (
            <MovieCard key={item.id} item={item} rank={i + 1} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
