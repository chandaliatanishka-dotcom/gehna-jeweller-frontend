import { useState, useRef, useEffect, useCallback } from "react";
import crystals from "../assets/crystals.jpg";

const DEBUG_MODE = false;
const ZOOM_SCALE = 6; // tighter crop = less neighbor bleed

const stones = [
  { name: "Ruby", meaning: "The stone of passion.", x: 24, y: 37 },
  { name: "Icy Diamond", meaning: "Pure brilliance.", x: 10, y: 10 },
  { name: "Cognac Diamond", meaning: "Warmth in every facet.", x: 30, y: 10 },
  { name: "Pink Diamond", meaning: "Rare, delicate, unforgettable.", x: 50, y: 10 },
  { name: "Emerald", meaning: "The stone of renewal.", x: 70, y: 10 },
  { name: "Peridot Trillion", meaning: "A flash of green brilliance.", x: 88, y: 13 },
  { name: "Chocolate Diamond", meaning: "Depth and warmth.", x: 10, y: 32 },
  { name: "Golden Topaz", meaning: "Golden radiance.", x: 30, y: 32 },
  { name: "Sapphire", meaning: "The stone of wisdom.", x: 50, y: 32 },
  { name: "Champagne Quartz", meaning: "Soft golden light.", x: 70, y: 32 },
  { name: "Rose Diamond", meaning: "Romance in a rare hue.", x: 90, y: 32 },
  { name: "Aqua Marine", meaning: "Calm as still water.", x: 10, y: 52 },
  { name: "Citrine Cushion", meaning: "A touch of sunlight.", x: 30, y: 52 },
  { name: "Pink Tourmaline", meaning: "Softness with character.", x: 50, y: 52 },
  { name: "Smoky Quartz", meaning: "Earthy, mysterious, refined.", x: 70, y: 52 },
  { name: "Yellow Marquise", meaning: "A golden silhouette.", x: 90, y: 52 },
  { name: "Blush Asscher", meaning: "Geometry softened by colour.", x: 10, y: 72 },
  { name: "White Diamond", meaning: "Timeless brilliance.", x: 30, y: 72 },
  { name: "Canary Marquise", meaning: "A rare golden glow.", x: 50, y: 72 },
  { name: "Amber Emerald Cut", meaning: "Richness in every facet.", x: 70, y: 72 },
  { name: "Honey Cushion", meaning: "Warm, luminous and soft.", x: 90, y: 72 },
  { name: "Sunshine Pear", meaning: "Light captured in a single facet.", x: 10, y: 92 },
  { name: "Mandarin Garnet", meaning: "Bold, fiery brilliance.", x: 30, y: 92 },
  { name: "Lemon Oval", meaning: "Bright and unexpected.", x: 50, y: 92 },
  { name: "Green Garnet", meaning: "Natural intensity.", x: 70, y: 92 },
  { name: "Champagne Oval", meaning: "Quiet golden elegance.", x: 90, y: 92 },
];

const PROXIMITY_THRESHOLD = 9;

const CrystalExperience = () => {
  const [activeStone, setActiveStone] = useState(null);
  const [visible, setVisible] = useState(false);
  const [cursorPct, setCursorPct] = useState({ x: 0, y: 0 });

  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    const sectionEl = wrapRef.current?.closest("section");
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (sectionEl) obs.observe(sectionEl);
    return () => obs.disconnect();
  }, []);

  const findNearestStone = (px, py) => {
    let closestIndex = null;
    let closestDist = Infinity;
    stones.forEach((stone, index) => {
      const dist = Math.hypot(px - stone.x, py - stone.y);
      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = index;
      }
    });
    return closestDist < PROXIMITY_THRESHOLD ? closestIndex : null;
  };

  useEffect(() => {
    const tick = () => {
      const t = target.current;
      const c = current.current;
      c.rx += (t.rx - c.rx) * 0.08;
      c.ry += (t.ry - c.ry) * 0.08;
      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${c.rx}deg) rotateY(${c.ry}deg)`;
        cardRef.current.style.boxShadow = `${-c.ry * 2}px ${c.rx * 2}px 60px rgba(0,0,0,0.5)`;
      }
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId.current);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    target.current.ry = (px / 100 - 0.5) * 14;
    target.current.rx = (0.5 - py / 100) * 10;
    if (DEBUG_MODE) setCursorPct({ x: px.toFixed(1), y: py.toFixed(1) });
  }, []);

  const resetTilt = useCallback(() => {
    target.current = { rx: 0, ry: 0 };
  }, []);

  const handleImageClick = (e) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    if (DEBUG_MODE) console.log(`Clicked at x: ${px.toFixed(1)}%, y: ${py.toFixed(1)}%`);
    const nearest = findNearestStone(px, py);
    if (nearest !== null) {
      setActiveStone((prev) => (prev === nearest ? null : nearest));
    }
  };

  return (
    <section className="relative bg-[#3B0B0B] text-[#F3E8D5] overflow-hidden" style={{ perspective: "1600px" }}>
      <div className="relative z-20 px-8 md:px-16 pt-24 pb-12">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[#C9A25E] text-[9px] tracking-[0.55em] uppercase mb-6">विरासत · ०५</p>
            <p className="text-[#D7B36D]/80 text-[9px] tracking-[0.5em] uppercase">The Language of Stones</p>
          </div>
          <p className="hidden md:block text-[#D7B36D]/60 text-[8px] tracking-[0.4em] uppercase">GEHNA · PRECIOUS STONES</p>
        </div>

        <div className={`text-center mt-14 transition-all duration-1000 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-[4.5rem] md:text-[7rem] leading-[0.8] tracking-[-0.03em]" style={{ fontFamily: "Cormorant Garamond" }}>
            Every stone
            <br />
            <span className="italic">holds a story.</span>
          </h2>
          <p className="mt-8 text-[#D8C6AF]/80 text-sm md:text-base max-w-md mx-auto leading-7">
            From the fire of a ruby to the quiet brilliance of a diamond, every stone carries a character of its own.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-[92%] md:w-[82%] max-w-[1200px]">
        {DEBUG_MODE && (
          <div className="mb-3 text-center text-[10px] tracking-widest text-[#F5DFA5] bg-black/40 py-1">
            DEBUG MODE — cursor: x {cursorPct.x}%, y {cursorPct.y}%
          </div>
        )}
        <div
          ref={wrapRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          className={`relative transition-opacity duration-1000 ease-out ${visible ? "opacity-100" : "opacity-0"}`}
        >
          <div
            ref={cardRef}
            onClick={handleImageClick}
            className="relative overflow-hidden rounded-sm cursor-pointer"
            style={{ transformStyle: "preserve-3d", willChange: "transform" }}
          >
            <img src={crystals} alt="Precious gemstones" className="block w-full h-auto select-none" draggable={false} />

            <div
              className={`absolute inset-0 bg-[#1a0505] pointer-events-none transition-opacity duration-500 ${
                activeStone !== null ? "opacity-40" : "opacity-0"
              }`}
            />

            {stones.map((stone, index) => {
              const isActive = activeStone === index;
              const isBottomHalf = stone.y > 55; // flip label above lens for lower rows

              return (
                <div
                  key={stone.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
                  style={{ left: `${stone.x}%`, top: `${stone.y}%`, transformStyle: "preserve-3d" }}
                >
                  {isActive && <span className="ripple-ring" />}

                  <div
                    className={`stone-lens rounded-full ${isActive ? "stone-lens-active" : ""}`}
                    style={{
                      backgroundImage: `url(${crystals})`,
                      backgroundSize: `${ZOOM_SCALE * 100}% ${ZOOM_SCALE * 100}%`,
                      backgroundPosition: `${stone.x}% ${stone.y}%`,
                      backgroundRepeat: "no-repeat",
                    }}
                  >
                    {/* vignette masks any faint neighbor peek at the very edge */}
                    <div className="lens-vignette" />
                    {isActive && <div className="lens-shine" />}
                  </div>

                  {/* LABEL — single owned animation, flips side based on row, keyed per stone so it never reuses a stale node */}
                  {isActive && (
                    <div
                      key={`label-${stone.name}`}
                      className={`stone-label ${isBottomHalf ? "stone-label-up" : "stone-label-down"}`}
                    >
                      <div className="bg-[#3B0B0B]/92 backdrop-blur-md px-5 py-3 border border-[#D7B36D]/40 shadow-[0_16px_32px_rgba(0,0,0,0.55)]">
                        <p className="text-[#E5C982] text-[9px] tracking-[0.4em] uppercase">{stone.name}</p>
                        <p className="text-[#F3E8D5] text-sm italic mt-1" style={{ fontFamily: "Cormorant Garamond" }}>
                          {stone.meaning}
                        </p>
                      </div>
                    </div>
                  )}

                  {DEBUG_MODE && (
                    <div className="absolute pointer-events-none z-50 flex flex-col items-center">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full border border-white" />
                      <span className="mt-1 text-[6px] bg-black text-white px-1 whitespace-nowrap">{stone.name}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative z-20 text-center py-14">
        <div className="flex items-center justify-center gap-4">
          <span className="w-10 h-px bg-[#C9A25E]/50" />
          <span className="text-[#C9A25E] text-xs">✦</span>
          <span className="w-10 h-px bg-[#C9A25E]/50" />
        </div>
        <p className="mt-5 text-[#D8C6AF]/70 text-[8px] tracking-[0.45em] uppercase">Touch a stone to discover its story</p>
      </div>

      <div className="relative z-20 px-8 md:px-16 pb-12 flex justify-between items-end">
        <p className="text-[#C9A25E]/50 text-[8px] tracking-[0.35em] uppercase">Precious stones · India</p>
        <p className="text-[#C9A25E]/50 text-[8px] tracking-[0.35em] uppercase">GEHNA</p>
      </div>

      <style>
        {`
          @keyframes sheen {
            0% { background-position: 0% 0%; }
            50% { background-position: 100% 100%; }
            100% { background-position: 0% 0%; }
          }

          .ripple-ring {
            position: absolute;
            width: 8px;
            height: 8px;
            border-radius: 9999px;
            border: 1.5px solid rgba(245, 223, 165, 0.6);
            opacity: 0;
            animation: rippleExpand 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes rippleExpand {
            0% { width: 8px; height: 8px; opacity: 0.8; border-width: 2px; }
            100% { width: 130px; height: 130px; opacity: 0; border-width: 0.5px; }
          }

          .stone-lens {
            position: relative;
            width: 6px;
            height: 6px;
            opacity: 0;
            border: 0px solid transparent;
            overflow: hidden;
            transform: scale(0.4) translateZ(0px);
            transition:
              width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
              height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
              transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
              opacity 0.3s ease-out,
              border-color 0.3s ease-out,
              box-shadow 0.5s ease-out;
          }

          .stone-lens-active {
            width: 104px;
            height: 104px;
            opacity: 1;
            border: 2px solid rgba(245, 223, 165, 0.85);
            transform: scale(1) translateZ(55px);
            box-shadow:
              0 0 24px 6px rgba(245, 223, 165, 0.4),
              0 20px 40px rgba(0, 0, 0, 0.6);
          }

          /* soft dark ring around the inner edge — hides any faint neighbor-stone peek at zoom boundary */
          .lens-vignette {
            position: absolute;
            inset: 0;
            border-radius: 9999px;
            box-shadow: inset 0 0 18px 10px rgba(0,0,0,0.55);
            pointer-events: none;
          }

          .lens-shine {
            position: absolute;
            inset: 0;
            background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.4) 50%, transparent 65%);
            background-size: 250% 250%;
            animation: sheen 3s ease-in-out infinite;
            pointer-events: none;
          }

          /* LABEL — one clean animation, fully owns its own transform, no class conflicts */
          .stone-label {
            position: absolute;
            left: 50%;
            white-space: nowrap;
            text-align: center;
            animation: labelIn 0.35s ease-out both;
          }
          .stone-label-down {
            top: calc(50% + 68px);
          }
          .stone-label-up {
            bottom: calc(50% + 68px);
          }
          @keyframes labelIn {
            from { opacity: 0; transform: translate(-50%, 6px); }
            to   { opacity: 1; transform: translate(-50%, 0); }
          }
        `}
      </style>
    </section>
  );
};

export default CrystalExperience;