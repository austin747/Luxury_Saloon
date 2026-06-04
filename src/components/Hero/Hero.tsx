import { useState, useEffect, useRef, useCallback } from "react";
import {
  SLIDES,
  SLIDE_DURATION_MS,
  TRANSITION_DURATION_MS,
} from "../../constant/Slideshow";
import type {Slide} from "../../constant/Slideshow";

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (index === current || transitioning) return;

      setTransitioning(true);
      setPrev(current);
      setCurrent(index);

      setTimeout(() => {
        setPrev(null);
        setTransitioning(false);
      }, TRANSITION_DURATION_MS);
    },
    [current, transitioning]
  );

  const advance = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo]);

 
  useEffect(() => {
    timerRef.current = setTimeout(advance, SLIDE_DURATION_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [advance]);

  const headingSizeClass = (size: Slide["headingSize"]) => {
    if (size === "3xl") return "text-3xl md:text-5xl";
    if (size === "2xl") return "text-2xl md:text-4xl";
    return "text-lg md:text-2xl";
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Slides */}
      {SLIDES.map((slide, i) => {
        const isActive = i === current;
        const isPrev = i === prev;

        return (
          <div
            key={slide.id}
            className="absolute inset-0"
            style={{
              zIndex: isActive ? 2 : isPrev ? 1 : 0,
              opacity: isActive ? 1 : isPrev ? (transitioning ? 0 : 1) : 0,
              transition: `opacity ${TRANSITION_DURATION_MS}ms ease`,
            }}
          >
            {/* Background */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform:
                  isActive && !transitioning ? "scale(1.04)" : "scale(1)",
                transition: `transform ${SLIDE_DURATION_MS}ms linear`,
              }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25" />

            {/* Content */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
              style={{
                opacity: isActive && !transitioning ? 1 : 0,
                transform:
                  isActive && !transitioning
                    ? "translateY(0)"
                    : "translateY(10px)",
                transition: `all ${TRANSITION_DURATION_MS}ms ease`,
              }}
            >
              <h2
                className={`text-white font-light uppercase mb-4 max-w-4xl ${headingSizeClass(
                  slide.headingSize
                )}`}
                style={{
                  letterSpacing: "0.18em",
                  lineHeight: "1.2",
                }}
              >
                {slide.heading}
              </h2>

              {slide.description && (
                <p
                  className="text-white/70 text-sm md:text-base max-w-md mb-8"
                  style={{
                    letterSpacing: "0.05em",
                    lineHeight: "1.6",
                  }}
                >
                  {slide.description}
                </p>
              )}

              <button
                className="px-10 py-3 text-xs uppercase transition-all duration-300"
                style={{
                  letterSpacing: "0.25em",
                  background:
                    slide.buttonStyle === "filled"
                      ? "#000"
                      : "transparent",
                  color: "#fff",
                  border:
                    slide.buttonStyle === "filled"
                      ? "1px solid #000"
                      : "1px solid rgba(255,255,255,0.9)",
                }}
                onMouseEnter={(e) => {
                  if (slide.buttonStyle === "outlined") {
                    e.currentTarget.style.background = "#fff";
                    e.currentTarget.style.color = "#000";
                  } else {
                    e.currentTarget.style.background = "#222";
                  }
                }}
                onMouseLeave={(e) => {
                  if (slide.buttonStyle === "outlined") {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#fff";
                  } else {
                    e.currentTarget.style.background = "#000";
                  }
                }}
              >
                {slide.buttonLabel}
              </button>
            </div>
          </div>
        );
      })}

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {SLIDES.map((_, i) => {
          const isActive = i === current;
          return (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: isActive
                  ? "#fff"
                  : "rgba(255,255,255,0.4)",
                transform: isActive ? "scale(1.2)" : "scale(1)",
                transition: "all 0.3s ease",
              }}
            />
          );
        })}
      </div>

      
      <div className="absolute top-0 left-0 w-full h-0.5 bg-white/20 z-10 overflow-hidden">
        <div
          key={current}
          className="h-full bg-white"
          style={{
            width: "100%",
            animation: `progressAnim ${SLIDE_DURATION_MS}ms linear`,
          }}
        />
      </div>

      {/* CSS animation */}
      <style>{`
        @keyframes progressAnim {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}