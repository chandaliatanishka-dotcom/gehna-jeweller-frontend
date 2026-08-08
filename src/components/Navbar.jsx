const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-14 py-8 flex items-start justify-between">

      {/* LOGO */}
      <div>
        <h1
          className="text-4xl tracking-[0.42em] text-[#E6C890]"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          GEHNA
        </h1>

        <p className="text-xs tracking-[0.5em] text-[#C9A25E] mt-1">
          विरासत
        </p>
      </div>

      {/* NAVIGATION */}
      <div className="flex gap-14 uppercase text-xs tracking-[0.35em] text-[#E6C890] pt-3">

        <a
          href="#collections"
          className="relative group transition duration-300 hover:text-[#FFF4E5]"
        >
          Collections
          <span className="absolute left-0 -bottom-2 w-0 h-px bg-[#C9A25E] transition-all duration-300 group-hover:w-full"></span>
        </a>

        <a
          href="#heritage"
          className="relative group transition duration-300 hover:text-[#FFF4E5]"
        >
          Heritage
          <span className="absolute left-0 -bottom-2 w-0 h-px bg-[#C9A25E] transition-all duration-300 group-hover:w-full"></span>
        </a>

        <a
          href="#journal"
          className="relative group transition duration-300 hover:text-[#FFF4E5]"
        >
          Journal
          <span className="absolute left-0 -bottom-2 w-0 h-px bg-[#C9A25E] transition-all duration-300 group-hover:w-full"></span>
        </a>

      </div>

    </nav>
  );
};

export default Navbar;