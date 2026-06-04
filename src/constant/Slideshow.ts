export interface Slide {
  id: number;
  image: string;
  heading: string;
  description?: string; 
  buttonLabel: string;
  buttonStyle: "filled" | "outlined";
  headingSize: "xl" | "2xl" | "3xl";
}

export const SLIDE_DURATION_MS = 5000;
export const TRANSITION_DURATION_MS = 900;
export const TRANSITION_DURATION_S = `${TRANSITION_DURATION_MS / 1000}s`;

export const SLIDES: Slide[] = [
  {
    id: 0,
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80",
    heading: "WELCOME TO JO HANSFORD",
    buttonLabel: "BOOK HERE",
    buttonStyle: "filled",
    headingSize: "3xl",
  },
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80",
    heading: "Wedding Season Hair",
    description:
      "Look breathtaking on your most important day with timeless bridal styling.",
    buttonLabel: "LEARN MORE",
    buttonStyle: "outlined",
    headingSize: "2xl",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80",
    heading: "HAIR CARE HANDPICKED BY THE EXPERTS AT JO HANSFORD.",
    buttonLabel: "SHOP HERE",
    buttonStyle: "outlined",
    headingSize: "xl",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1600&q=80",
    heading: "Inside the Height of Luxury: Jo Hansford's Six-Star Salon",
    description:
      "Discover refined elegance in the heart of Mayfair.",
    buttonLabel: "READ HERE",
    buttonStyle: "outlined",
    headingSize: "2xl",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80",
    heading: "Your Destination for Expert Beauty & Skin Care",
    description:
      "Advanced treatments designed to reveal radiant, healthy skin.",
    buttonLabel: "DISCOVER MORE",
    buttonStyle: "outlined",
    headingSize: "2xl",
  },
];

export const DOT_COUNT = SLIDES.length;