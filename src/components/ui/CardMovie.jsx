const IMG_URL = "https://image.tmdb.org/t/p/w342";

function MovieCard({ item, rank }) {
  const title = item.title || item.name;
  const isTv = item.media_type === "movie" || item.first_air_date;

  return (
    <div className="relative w-44 aspect-[2/3] rounded-xl overflow-hidden group cursor-pointer bg-neutral-800">
      <img
        src={
          item.poster_path ? `${IMG_URL}${item.poster_path}` : "/no-poster.png"
        }
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition"
      />

      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 to-transparent" />

      {rank && (
        <span className="absolute top-2 left-2.5 text-3xl font-extrabold text-white drop-shadow">
          {rank}
        </span>
      )}

      {isTv && item.number_of_seasons && (
        <span className="absolute top-2 right-2 bg-white text-black text-xs font-bold px-2 py-0.5 rounded">
          S{item.number_of_seasons}
        </span>
      )}

      <div className="absolute bottom-2 inset-x-2.5 flex justify-between text-sm font-semibold text-white">
        <span className="text-yellow-400">
          ⭐ {item.vote_average?.toFixed(1)}
        </span>
        {item.number_of_episodes && <span>▶ {item.number_of_episodes}</span>}
      </div>
    </div>
  );
}

export default MovieCard;
