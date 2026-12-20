import filemImage from "../../assets/filem.webp";

const CardMovie = () => {
  return (
    <div>
      <div className="relative w-40 aspect-[2/3] rounded-xl overflow-hidden group cursor-pointer">
        <img
          src={filemImage}
          alt="filem"
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 to-transparent">
          <div>
            <span>SERIES</span>
            <span>ONGOING</span>
          </div>
          <div>
            <span>⭐ 8.5</span>
            <span>12</span>
          </div>
        </div>
      </div>
      <h3>Ini judul Filem</h3>
    </div>
  );
};
export default CardMovie;
