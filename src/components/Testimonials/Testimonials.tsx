import { useState, useEffect, useRef } from "react";


import {
  TESTIMONIALS,
  TOTAL,
  AUTO_ADVANCE_MS,
  TRANSITION_MS,
} from "../../constant/Testimonial";


function getLogoStyle(logoStyle: string): React.CSSProperties {
  if (logoStyle === "serif-thin")
    return { fontSize: "1.6rem", fontWeight: 300, letterSpacing: "0.22em" };
  if (logoStyle === "display")
    return { fontSize: "1.8rem", fontWeight: 200, letterSpacing: "0.4em" };
  if (logoStyle === "sans-bold")
    return { fontSize: "1.2rem", fontWeight: 900, letterSpacing: "0.15em", fontFamily: "Arial, sans-serif" };
  if (logoStyle === "serif-bold")
    return { fontSize: "0.85rem", fontWeight: 700, lineHeight: 1.3 };
  return {};
}



export default function TestimonialsSection() {

 
  const [current, setCurrent] = useState(0);

 
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);


  const goTo = (index: number) => {
    setCurrent(index);
  };

  
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % TOTAL);
    }, AUTO_ADVANCE_MS);

    
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current]);

  
  const leftIndex  = (current - 1 + TOTAL) % TOTAL;
  const rightIndex = (current + 1) % TOTAL;

  return (
    <section className="w-full bg-[#e8e8e8] py-16 px-4 text-center overflow-hidden select-none">

      {/* ── Section title ── */}
      <h2
        className="text-neutral-500 mb-12"
        style={{ letterSpacing: "0.42em", fontWeight: 300, fontSize: "1rem" }}
      >
        TESTIMONIALS
      </h2>

      {/* ── 3-card row ── */}
      {/* We only render the 3 visible cards (left, center, right) */}
      <div className="flex items-center justify-center max-w-5xl mx-auto">

        {/* Map over the 3 positions: [leftIndex, current, rightIndex] */}
        {[leftIndex, current, rightIndex].map((slideIndex, position) => {

          const item     = TESTIMONIALS[slideIndex]; // data for this card
          const isCenter = position === 1;           // true only for the middle card

          return (
            <div
              key={item.id}
              // Clicking a side card navigates to it
              onClick={() => {
                if (position === 0) goTo(leftIndex);
                if (position === 2) goTo(rightIndex);
              }}
              style={{
                // All 3 cards animate smoothly when `current` changes
                transition: `all ${TRANSITION_MS}ms ease`,

                // Center card: full size + full opacity
                // Side cards: slightly shrunk + faded
                transform: isCenter ? "scale(1)" : "scale(0.93)",
                opacity:   isCenter ? 1 : 0.6,
                zIndex:    isCenter ? 2 : 1,

                // Negative margin makes side cards peek under the center card
                marginLeft:  position === 1 ? "-24px" : "0",
                marginRight: position === 1 ? "-24px" : "0",

                cursor: isCenter ? "default" : "pointer",
                flexShrink: 0,
                width: "340px",
              }}
            >
              {/* ── White card ── */}
              <div
                className="bg-white flex flex-col items-center justify-center text-center"
                style={{ padding: "2.5rem 2rem", height: "260px" }}
              >
                {/* Large decorative opening quote mark */}
                <span style={{ fontSize: "2.4rem", fontWeight: 700, lineHeight: 1, marginBottom: "0.8rem" }}>
                  &ldquo;
                </span>

                {/* Quote text — italic, medium size */}
                <p
                  className="text-neutral-600"
                  style={{ fontSize: "0.88rem", fontStyle: "italic", lineHeight: 1.8 }}
                >
                  {item.quote}
                </p>

                {/* Publication logo — styled differently per source using getLogoStyle() */}
                <div
                  className="text-neutral-900"
                  style={{ marginTop: "1rem", ...getLogoStyle(item.logoStyle) }}
                >
                  {item.source}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Dot navigation ── */}
      {/* One dot per testimonial; active dot is darker + slightly bigger */}
      <div className="flex justify-center gap-3 mt-10">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            style={{
              width:           i === current ? "11px" : "9px",
              height:          i === current ? "11px" : "9px",
              borderRadius:    "50%",
              border:          "none",
              backgroundColor: i === current ? "#555" : "#bbb",
              cursor:          "pointer",
              transition:      "all 0.3s ease",
              padding:         0,
            }}
          />
        ))}
      </div>

    </section>
  );
}