import { useState, useEffect, useRef } from "react";
import { FaInstagram } from "react-icons/fa";

const VISIBLE_CARDS = 4;
const INTERVAL_MS = 2800;
const INSTAGRAM_HANDLE = "@johansfordsalon";
const INSTAGRAM_URL = "https://www.instagram.com/johansfordsalon/";

const CARDS = [
  { image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=520&fit=crop", title: "COACHELLA", subtitle: "HAIR LOOKS WE LOVE", footer: "johansford.com" },
  { image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=520&fit=crop", title: "WELCOME TO", subtitle: "JO HANSFORD", footer: "JOHANSFORD.COM" },
  { image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=520&fit=crop", title: "WE DON'T JUST DO", subtitle: "THE BEST HAIR IN LONDON", footer: "JO HANSFORD" },
  { image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=520&fit=crop", title: "BRUNETTE", subtitle: "BALAYAGE MASTERCLASS", footer: "johansford.com" },
  { image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&h=520&fit=crop", title: "WORLD WOMEN'S", subtitle: "WELLNESS DAY", footer: "JOHANSFORD.COM" },
  { image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=520&fit=crop", title: "SPRING", subtitle: "COLOUR EDIT", footer: "johansford.com" },
  { image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=520&fit=crop", title: "GLOWWA", subtitle: "HAIR WELLNESS DAY", footer: "JOHANSFORD.COM" },
];

const CARD_WIDTH = 100 / VISIBLE_CARDS; // 25%

export default function FollowUsSlider() {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSlides = CARDS.length - VISIBLE_CARDS + 1;

  const startInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, INTERVAL_MS);
  };

  useEffect(() => {
    startInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <div className="py-10 px-4">

      <p className="text-center text-xs tracking-widest text-gray-400 uppercase mb-6">
        Follow Us
      </p>

      {/* Slider Track */}
      <div className="overflow-hidden w-full">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * CARD_WIDTH}%)` }}
        >
          {CARDS.map((card, i) => (
            <div
              key={i}
              className="shrink-0 px-1.5"
              style={{ width: `${CARD_WIDTH}%` }}
            >
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="group block relative h-70 rounded-2xl overflow-hidden"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Image */}
                <img
                  src={card.image}
                  alt={card.subtitle}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${hovered === i ? "scale-105" : "scale-100"}`}
                />

                {/* Gradient overlay — pure Tailwind */}
                <div className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent" />

                {/* Text */}
                <div className="absolute bottom-0 inset-x-0 p-4 text-center">
                  <p className="text-white text-xs tracking-widest uppercase opacity-75">{card.title}</p>
                  <p className="text-white text-sm font-bold tracking-wide uppercase mt-0.5">{card.subtitle}</p>
                  <p className="text-white text-xs mt-1 opacity-50 tracking-wider">{card.footer}</p>
                </div>

                {/* Instagram badge */}
                <div className={`absolute top-3 left-3 flex items-center gap-1.5 bg-black/40 rounded-full px-2 py-1 transition-opacity duration-300 ${hovered === i ? "opacity-100" : "opacity-0"}`}>
                  <FaInstagram className="text-white text-sm" />
                  <span className="text-white text-xs">{INSTAGRAM_HANDLE}</span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center items-center gap-2 mt-6">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); startInterval(); }}
            className={`rounded-full transition-all duration-300 focus:outline-none h-2 ${current === i ? "w-5 bg-gray-800" : "w-2 bg-gray-300"}`}
          />
        ))}
      </div>

    </div>
  );
}