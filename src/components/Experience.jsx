import experience from "../assets/experience.jpg";

const Experience = () => {
  return (
    <section className="relative h-[85vh] min-h-[650px] overflow-hidden">

      {/* FULL BLEED IMAGE */}

      <img
        src={experience}
        alt="GEHNA editorial"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          scale-[1.03]
        "
      />

      {/* BURGUNDY OVERLAY */}

      <div
        className="
          absolute
          inset-0
          bg-[#3B0B0B]/55
        "
      />

      {/* SOFT GRADIENT */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#260707]/75
          via-transparent
          to-[#3B0B0B]/25
        "
      />

      {/* TOP ARCHIVAL LABEL */}

      <div className="absolute top-10 left-12 z-10">

        <p className="text-[#E0BE7A] text-[10px] tracking-[0.5em] uppercase">
          विरासत · ०५
        </p>

      </div>


      {/* TOP RIGHT */}

      <div className="absolute top-10 right-12 z-10 hidden md:block">

        <p className="text-[#E0BE7A]/80 text-[9px] tracking-[0.4em] uppercase">
          The House of GEHNA
        </p>

      </div>


      {/* CENTER CONTENT */}

      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">

        <div className="text-center text-[#F3E8D5]">

          <p className="text-[#D7B36D] text-[10px] tracking-[0.6em] uppercase mb-8">
            The Heirloom
          </p>


          <h2
            className="
              text-[5rem]
              md:text-[7rem]
              leading-[0.8]
              tracking-[-0.03em]
            "
            style={{ fontFamily: "Cormorant Garamond" }}
          >
            Some legacies
            <br />
            <span className="italic">
              are worn.
            </span>
          </h2>


          {/* GOLD DETAIL */}

          <div className="flex items-center justify-center gap-4 mt-10">

            <span className="w-16 h-px bg-[#D7B36D]/70" />

            <span className="text-[#D7B36D] text-xs">
              ✦
            </span>

            <span className="w-16 h-px bg-[#D7B36D]/70" />

          </div>


          <p
            className="
              mt-8
              text-[#F0DECB]
              text-xl
              md:text-2xl
              italic
            "
            style={{ fontFamily: "Cormorant Garamond" }}
          >
            Timeless pieces of art, for Art
          </p>


          {/* CTA */}

          <button
            className="
              group
              mt-10
              text-[#E0BE7A]
              text-[10px]
              tracking-[0.45em]
              uppercase
            "
          >

            <span>
              Enter the House
            </span>

            <span className="inline-block ml-3 transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>

            <div className="h-px bg-[#D7B36D]/60 mt-3 w-full group-hover:bg-[#D7B36D] transition duration-500" />

          </button>

        </div>

      </div>


      {/* BOTTOM DETAILS */}

      <div className="absolute bottom-9 left-12 z-10">

        <p className="text-[#E0BE7A]/70 text-[8px] tracking-[0.4em] uppercase">
          Handcrafted in India
        </p>

      </div>


      <div className="absolute bottom-9 right-12 z-10">

        <p className="text-[#E0BE7A]/70 text-[8px] tracking-[0.4em] uppercase">
          GEHNA · विरासत
        </p>

      </div>


      {/* SCROLL INDICATOR */}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center">

        <span className="text-[#F3E8D5]/70 text-[8px] tracking-[0.35em] uppercase mb-3">
          Discover
        </span>

        <span className="w-px h-8 bg-[#D7B36D]/70" />

      </div>

    </section>
  );
};

export default Experience;