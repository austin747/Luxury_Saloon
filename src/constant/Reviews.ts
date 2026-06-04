// ─── REVIEWS CONSTANTS LAYER ───────────────────────────────────────────────────
// All your review data and settings live here.
// To add/edit reviews → update the REVIEWS array below.
// To change timing   → update the duration constants below.

// ── Type: shape of one review card ──
export interface Review {
  id: number;
  rating: number;       // Star rating out of 5
  title: string;        // Short review title (e.g. "Hair cut by Dino")
  isOrganic: boolean;   // Shows "Organic review" badge when true
  body: string;         // Full review text
  author: string;       // Reviewer's name (empty string if anonymous)
  date: string;         // Display date (e.g. "9 Apr 2026")
}

// ── Timing settings ──
export const AUTO_ADVANCE_MS  = 4000;  // How long each group of cards stays visible
export const TRANSITION_MS    = 400;   // Speed of the slide-in/out animation
export const CARDS_PER_VIEW   = 3;     // How many cards are shown at once

// ── Review data ──
export const REVIEWS: Review[] = [
  {
    id: 0,
    rating: 5,
    title: "Hair cut by Dino",
    isOrganic: true,
    body: "Fantastic stylist, always a great cut and I leave feeling fabulous, thank you Dino! Also, the salon was quieter today and a much more enjoyable experience.",
    author: "",
    date: "9 Apr 2026",
  },
  {
    id: 1,
    rating: 5,
    title: "Wonderful",
    isOrganic: true,
    body: "Love my cut, love my colour! Nathalie is a hair genius! Thank you",
    author: "Susie Reid",
    date: "2 Apr 2026",
  },
  {
    id: 2,
    rating: 5,
    title: "tint",
    isOrganic: true,
    body: "Amazing !",
    author: "Jennifer Marwick",
    date: "2 Apr 2026",
  },
  {
    id: 3,
    rating: 5,
    title: "Exceptional Colour",
    isOrganic: true,
    body: "Best highlights I have ever had. The team really listened to exactly what I wanted and delivered perfection.",
    author: "Sarah Collins",
    date: "28 Mar 2026",
  },
  {
    id: 4,
    rating: 5,
    title: "A true luxury experience",
    isOrganic: true,
    body: "From the moment I walked in I felt completely at ease. The attention to detail is second to none.",
    author: "Emma Thompson",
    date: "20 Mar 2026",
  },
  {
    id: 5,
    rating: 5,
    title: "Outstanding as always",
    isOrganic: true,
    body: "I have been coming here for years and the quality never drops. Consistently brilliant every single visit.",
    author: "Rachel Moore",
    date: "15 Mar 2026",
  },
];

// Total number of slide groups (e.g. 6 reviews ÷ 3 per view = 2 pages)
export const TOTAL_PAGES = Math.ceil(REVIEWS.length / CARDS_PER_VIEW);