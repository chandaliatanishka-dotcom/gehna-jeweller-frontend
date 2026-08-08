import anklet from "../assets/anklet.jpg";
import bangles from "../assets/bangles.jpg";
import classicgirl from "../assets/classicgirl.jpg";
import crafts from "../assets/crafts.jpg";
import hands from "../assets/hands.jpg";
import modernw from "../assets/modernw.jpg";
import piercings from "../assets/piercings.jpg";

const Heritage = () => {
  const images = [
    {
      src: classicgirl,
      label: "The Woman",
    },
    {
      src: crafts,
      label: "The Craft",
    },
    {
      src: bangles,
      label: "The Ornament",
    },
    {
      src: hands,
      label: "The Detail",
    },
    {
      src: anklet,
      label: "The Tradition",
    },
    {
      src: modernw,
      label: "The Modern Muse",
    },
    {
      src: piercings,
      label: "The Ritual",
    },
  ];

  return (
    <section
      className="
        relative
        bg-[#F3E8D5]
        text-[#3B1717]
        overflow-hidden
        py-16
      "
    >

      {/* TOP LABEL */}

      <div className="px-14 mb-8">
        <p className="text-[#9B7444] text-xs tracking-[0.45em] uppercase">
          विरासत · ०२
        </p>
      </div>


      {/* INTRO */}

      <div className="text-center px-6">

        <p className="text-[#A47A43] uppercase tracking-[0.55em] text-sm mb-6">
          The Legacy
        </p>

        <h2
          className="text-[5.5rem] leading-[0.85]"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          The Art of
          <br />
          <span className="italic">Adornment.</span>
        </h2>

        <p className="mt-7 max-w-xl mx-auto text-[#705C4A] text-lg leading-8">
          Jewellery is more than an ornament. It carries stories, rituals,
          craftsmanship and memories from one generation to the next.
        </p>

      </div>


      {/* MOVING ARCHIVE */}

      <div className="relative mt-16 overflow-hidden">

        {/* LEFT FADE */}

        <div
          className="
            absolute
            left-0
            top-0
            bottom-0
            w-32
            bg-gradient-to-r
            from-[#F3E8D5]
            to-transparent
            z-10
            pointer-events-none
          "
        />

        {/* RIGHT FADE */}

        <div
          className="
            absolute
            right-0
            top-0
            bottom-0
            w-32
            bg-gradient-to-l
            from-[#F3E8D5]
            to-transparent
            z-10
            pointer-events-none
          "
        />


        {/* MOVING IMAGE TRACK */}

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">

          {[...images, ...images].map((item, index) => (

            <div
              key={index}
              className="
                relative
                w-[250px]
                h-[330px]
                mx-3
                shrink-0
                overflow-hidden
                group
              "
            >

              <img
                src={item.src}
                alt={item.label}
                className="
                  w-full
                  h-full
                  object-cover
                  grayscale
                  transition-all
                  duration-700
                  group-hover:grayscale-0
                  group-hover:scale-105
                "
              />

              {/* IMAGE OVERLAY */}

              <div
                className="
                  absolute
                  inset-0
                  bg-[#3B1717]/10
                  group-hover:bg-transparent
                  transition
                  duration-700
                "
              />

              {/* IMAGE LABEL */}

              <div className="absolute bottom-5 left-5">

                <p className="text-white text-[10px] uppercase tracking-[0.35em]">
                  {item.label}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* QUOTE */}

      <div className="text-center mt-16 px-6">

        <div className="flex justify-center items-center gap-5 mb-6">

          <span className="w-16 h-px bg-[#C9A25E]" />

          <span className="text-[#A47A43] text-xs">
            ✦
          </span>

          <span className="w-16 h-px bg-[#C9A25E]" />

        </div>

        <h3
          className="text-4xl italic text-[#4A1616]"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          What we inherit,
          <br />
          we reinterpret.
        </h3>

        <p className="mt-6 text-xs tracking-[0.4em] uppercase text-[#9B7444]">
          Crafted across generations
        </p>

      </div>

    </section>
  );
};

export default Heritage;