export interface Testimonial {
  id: number;
  quote: string;       
  source: string;      
  logoStyle: "serif-thin" | "serif-bold" | "sans-bold" | "display";
}

// --- Timing Settings ---
export const AUTO_ADVANCE_MS = 4000;   // How long each slide stays (4 seconds)
export const TRANSITION_MS   = 500;    // How fast the slide animation is

// --- Testimonials Data ---
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 0,
    quote: "Jo Hansford is a household name when it comes to colour, expect luxury-looking classic colour when you leave",
    source: "BAZAAR",
    logoStyle: "serif-thin",
  },
  {
    id: 1,
    quote: "The colourists here know what's what, and they're scrupulous about technique",
    source: "TATLER",
    logoStyle: "display",
  },
  {
    id: 2,
    quote: "This place is a tried-and-tested safe haven. The attention to care is amazing...",
    source: "GLAMOUR",
    logoStyle: "sans-bold",
  },
  {
    id: 3,
    quote: "The salon is beautiful, serene and oozes luxury but in an understated way",
    source: "London Evening Standard",
    logoStyle: "serif-bold",
  },
  {
    id: 4,
    quote: "Choose Jo Hansford if you want some serious expertise and a picture perfect finish",
    source: "GRAZIA",
    logoStyle: "serif-thin",
  },
];

// Total number of testimonials (used for dot navigation)
export const TOTAL = TESTIMONIALS.length;