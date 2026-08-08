import hero from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen overflow-hidden px-14 pt-28 pb-16"
      style={{
        background:
          "linear-gradient(135deg, #2B0808 0%, #4A1111 45%, #6A1E1E 100%)",
      }}
    >
      {/* SUBTLE AMBIENT GLOW */}
      <div className="absolute -left-40 bottom-0 w-[500px] h-[500px] rounded-full bg-[#8C4A32] opacity-20 blur-[120px]" />

      {/* MAIN HERO CONTENT */}
      <div className="relative z-10 min-h-[calc(100vh-140px)] flex items-center">

        {/* LEFT */}
        <div className="w-[48%] pl-10 animate-[heroText_1s_ease-out_forwards] opacity-0">

          <p className="uppercase tracking-[0.5em] text-[#C9A25E] mb-6 mt-16 text-sm">
            Indian Heritage Jewellery
          </p>

          <h1
            className="text-[5.4rem] leading-[0.88] text-[#F6E9D8]"
            style={{ fontFamily: "Cormorant Garamond" }}
          >
            Jewellery
            <br />
            of the
            <br />
            <span className="italic">Maharanis.</span>
          </h1>

          <p className="mt-8 text-lg text-[#D8C6AF] max-w-[440px] leading-8">
            Handcrafted heirlooms inspired by India's royal heritage,
            created for the women who carry tradition with timeless
            elegance.
          </p>

          <button
            className="
              mt-9
              border border-[#C9A25E]
              text-[#E6C890]
              px-8 py-4
              rounded-full
              tracking-wide
              hover:bg-[#C9A25E]
              hover:text-[#2B0808]
              transition-all duration-500
            "
          >
            Discover Collection →
          </button>

        </div>


        {/* RIGHT IMAGE */}
        <div
          className="
            w-[52%]
            h-[84vh]
            ml-16
            flex
            justify-start
            animate-[heroImage_1.4s_ease-out_forwards]
            opacity-0
          "
        >

          <div className="relative h-full w-[90%] overflow-hidden rounded-t-[180px] rounded-b-[45px]">

            <img
              src={hero}
              alt="GEHNA Indian jewellery"
              className="
                w-full
                h-full
                object-cover
                object-center
                scale-105
                transition-transform
                duration-[2000ms]
                hover:scale-110
              "
            />

            {/* IMAGE GRADIENT */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B0808]/45 via-transparent to-transparent" />

          </div>

        </div>

      </div>


      {/* BOTTOM LEFT */}
      <div className="absolute bottom-7 left-14 flex items-center gap-4 text-[#C9A25E] text-xs tracking-[0.4em] uppercase">
        <span>विरासत</span>
        <span className="w-10 h-px bg-[#C9A25E]" />
        <span>०१</span>
      </div>


      {/* BOTTOM RIGHT */}
      <div className="absolute bottom-7 right-14 flex items-center gap-4 text-[#D8C6AF] text-xs tracking-[0.35em] uppercase">
        <span>Scroll</span>
        <span className="w-12 h-px bg-[#C9A25E]" />
      </div>

    </section>
  );
};

export default Hero;