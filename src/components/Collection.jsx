import polki from "../assets/polki.jpg";
import kundan from "../assets/kundan.jpg";
import jadau from "../assets/jadau.jpg";
import meenakari from "../assets/meenakari.jpg";

const Collection = () => {
  const collections = [
    {
      name: "Polki",
      description: "Uncut brilliance, preserved through generations.",
      image: polki,
    },
    {
      name: "Kundan",
      description: "The art of setting light in gold.",
      image: kundan,
    },
    {
      name: "Jadau",
      description: "Royal craftsmanship, suspended in time.",
      image: jadau,
    },
    {
      name: "Meenakari",
      description: "Colour, enamel and centuries of tradition.",
      image: meenakari,
    },
  ];

  return (
    <section
      id="collections"
      className="relative bg-[#F3E8D5] text-[#3B1717] px-10 py-20 overflow-hidden"
    >
      {/* HEADER */}

      <div className="max-w-[1100px] mx-auto mb-16">

        <p className="text-[#9B7444] text-xs tracking-[0.45em] uppercase mb-6">
          संग्रह · ०३
        </p>

        <div className="flex justify-between items-end">

          <h2
            className="text-[4.8rem] leading-[0.85]"
            style={{ fontFamily: "Cormorant Garamond" }}
          >
            The
            <br />
            <span className="italic">Collection.</span>
          </h2>

          <p className="max-w-[320px] text-[#705C4A] leading-7 text-sm text-right">
            An archive of Indian artistry, where ancient craftsmanship
            meets the woman of today.
          </p>

        </div>

      </div>


      {/* COLLECTION CARDS */}

      <div className="max-w-[1100px] mx-auto grid grid-cols-4 gap-6 items-start">

        {collections.map((item, index) => (

          <div
            key={item.name}
            className="group cursor-pointer"
          >

            {/* IMAGE */}

            <div className="relative overflow-hidden w-full">

              <img
                src={item.image}
                alt={item.name}
                className="
                  w-full
                  h-auto
                  block
                  transition-transform
                  duration-700
                  ease-out
                  group-hover:scale-[1.035]
                "
              />

              {/* GOLD INNER FRAME */}

              <div
                className="
                  absolute
                  inset-3
                  border
                  border-transparent
                  group-hover:border-[#C9A25E]/80
                  transition-all
                  duration-700
                  pointer-events-none
                "
              />

            </div>


            {/* INFORMATION */}

            <div className="mt-6">

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-[#9B7444] text-[8px] tracking-[0.5em] uppercase mb-2">
                    ०{index + 1}
                  </p>

                  <h3
                    className="
                      text-4xl
                      leading-none
                      tracking-wide
                      text-[#3B1717]
                      transition-all
                      duration-500
                      group-hover:text-[#8C2020]
                    "
                    style={{ fontFamily: "Cormorant Garamond" }}
                  >
                    {item.name}
                  </h3>

                </div>

                <span
                  className="
                    text-[#A47A43]
                    text-xl
                    mt-3
                    transition-transform
                    duration-500
                    group-hover:translate-x-2
                  "
                >
                  →
                </span>

              </div>

              <p className="mt-3 text-xs text-[#806B58] leading-5 max-w-[190px]">
                {item.description}
              </p>

            </div>

          </div>

        ))}

      </div>


      {/* BOTTOM DETAIL */}

      <div className="flex justify-center mt-16">

        <div className="flex items-center gap-4 text-[#9B7444]">

          <span className="w-12 h-px bg-[#C9A25E]" />

          <span className="text-[10px] tracking-[0.4em] uppercase">
            Crafted in India
          </span>

          <span className="w-12 h-px bg-[#C9A25E]" />

        </div>

      </div>

    </section>
  );
};

export default Collection;