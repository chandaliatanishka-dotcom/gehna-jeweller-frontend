import footerVideo from "../assets/gehna-footer.mp4";

const Footer = () => {
  return (
    <footer className="bg-[#F3E8D5] text-[#3B1717]">

      {/* CINEMATIC VIDEO */}

      <section className="relative h-[78vh] min-h-[600px] overflow-hidden">

        <video
          src={footerVideo}
          autoPlay
          muted
          loop
          playsInline
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
          "
        />

        {/* VERY LIGHT BURGUNDY OVERLAY */}

        <div className="absolute inset-0 bg-[#3B0B0B]/15" />

        {/* SUBTLE BOTTOM GRADIENT */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#260707]/40 via-transparent to-transparent" />


        {/* TOP LABEL */}

        <div className="absolute top-10 left-12 z-10">
          <p className="text-[#E2C27D] text-[9px] tracking-[0.5em] uppercase">
            विरासत · ०६
          </p>
        </div>


        {/* CENTER TEXT */}

        <div className="absolute inset-0 z-10 flex items-center justify-center text-center px-6">

          <div>

            <p className="text-[#D7B36D] text-[10px] tracking-[0.6em] uppercase mb-8">
              The House of GEHNA
            </p>

            <h2
              className="
                text-[#F3E8D5]
                text-[5rem]
                md:text-[8rem]
                leading-[0.78]
                tracking-[-0.03em]
              "
              style={{ fontFamily: "Cormorant Garamond" }}
            >
              Made to be
              <br />
              <span className="italic">
                remembered.
              </span>
            </h2>

            <div className="flex justify-center items-center gap-4 mt-10">

              <span className="w-14 h-px bg-[#D7B36D]/70" />

              <span className="text-[#D7B36D] text-xs">
                ✦
              </span>

              <span className="w-14 h-px bg-[#D7B36D]/70" />

            </div>

          </div>

        </div>


        {/* BOTTOM LABEL */}

        <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 text-center">

          <p className="text-[#F3E8D5]/80 text-[8px] tracking-[0.4em] uppercase">
            Crafted across generations
          </p>

        </div>

      </section>


      {/* ACTUAL FOOTER */}

      <section className="relative overflow-hidden px-10 md:px-16 py-20">

        {/* GIANT BACKGROUND GEHNA */}

        <div
          className="
            absolute
            -bottom-12
            left-1/2
            -translate-x-1/2
            text-[13rem]
            md:text-[18rem]
            leading-none
            text-[#4A1111]/[0.035]
            whitespace-nowrap
            pointer-events-none
            select-none
          "
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          GEHNA
        </div>


        <div className="relative z-10">

          {/* TOP LINE */}

          <div className="w-full h-px bg-[#9B7444]/30 mb-16" />


          {/* FOOTER COLUMNS */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-14">


            {/* BRAND */}

            <div>

              <h3
                className="text-5xl tracking-[0.06em]"
                style={{ fontFamily: "Cormorant Garamond" }}
              >
                GEHNA
              </h3>

              <p className="mt-2 text-[8px] tracking-[0.4em] uppercase text-[#9B7444]">
                Indian Fine Jewellery
              </p>

              <p className="mt-7 max-w-xs text-sm leading-7 text-[#705C4A]">
                Jewellery shaped by heritage, craftsmanship,
                and the women who carry it forward.
              </p>

            </div>


            {/* EXPLORE */}

            <div>

              <p className="text-[9px] tracking-[0.45em] uppercase text-[#9B7444] mb-7">
                Explore
              </p>

              <div className="flex flex-col gap-4 text-sm">

                <a
                  href="#"
                  className="hover:translate-x-2 transition-transform duration-300"
                >
                  Collections
                </a>

                <a
                  href="#"
                  className="hover:translate-x-2 transition-transform duration-300"
                >
                  Heritage
                </a>

                <a
                  href="#"
                  className="hover:translate-x-2 transition-transform duration-300"
                >
                  Journal
                </a>

              </div>

            </div>


            {/* FOLLOW */}

            <div>

              <p className="text-[9px] tracking-[0.45em] uppercase text-[#9B7444] mb-7">
                Follow the House
              </p>

              <div className="flex flex-col gap-4 text-sm">

                <a
                  href="#"
                  className="hover:translate-x-2 transition-transform duration-300"
                >
                  Instagram →
                </a>

                <a
                  href="#"
                  className="hover:translate-x-2 transition-transform duration-300"
                >
                  Pinterest →
                </a>

                <a
                  href="#"
                  className="hover:translate-x-2 transition-transform duration-300"
                >
                  Contact →
                </a>

              </div>

            </div>

          </div>


          {/* FINAL SIGNATURE */}

          <div className="mt-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">

            <p
              className="text-4xl md:text-5xl italic"
              style={{ fontFamily: "Cormorant Garamond" }}
            >
              विरासत
            </p>

            <div className="text-left md:text-right">

              <p className="text-[8px] tracking-[0.4em] uppercase text-[#9B7444]">
                Crafted in India
              </p>

              <p className="text-[8px] tracking-[0.3em] uppercase text-[#9B7444] mt-2">
                © 2026 GEHNA
              </p>

            </div>

          </div>

        </div>

      </section>

    </footer>
  );
};

export default Footer;