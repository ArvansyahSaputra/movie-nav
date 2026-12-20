const Navbar = () => {
  return (
    <div className="h-12 bg-amber-50 my-5 mx-10 rounded-3xl flex justify-between">
      <div className="my-auto ml-5 font-[family-name:var(--heading)] ">
        MOVNAV
      </div>
      <input
        placeholder="Cari film anda di sini...."
        className="w-80 h-7 my-auto mr-10"
      />
    </div>
  );
};

export default Navbar;
