import filemImage from "../../assets/filem.webp";

const CardMovie = () => {
  return (
    <div>
      <div className="relative w-44 aspect-[2/3] rounded-xl overflow-hidden group cursor-pointer">
        <img
          src={filemImage}
          alt="Poster film"
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 to-transparent"></div>

        <span className="absolute top-2 left-2.5 text-3xl font-extrabold text-white drop-shadow">
          2
        </span>
        <span className="absolute top-2 right-2 bg-white text-black text-xs font-bold px-2 py-0.5 rounded">
          S2
        </span>

        <div className="absolute bottom-2 inset-x-2.5 flex justify-between text-sm font-semibold text-white">
          <span class="text-yellow-400">⭐ 8.5</span>
          <span>▶ 66</span>
        </div>
      </div>
      <h3>INI JDUL FILM</h3>
    </div>
  );
};
export default CardMovie;
