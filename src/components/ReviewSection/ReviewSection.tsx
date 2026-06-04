import { useState, useEffect, useRef } from "react";

import {
  REVIEWS,
  AUTO_ADVANCE_MS,
  TRANSITION_MS,
  CARDS_PER_VIEW,
  TOTAL_PAGES,
} from "../../constant/Reviews";

/* ⭐ Star Rating */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className="text-lg"
          style={{ color: star <= rating ? "#a78bfa" : "#6b7280" }}
        >
          ★
        </span>
      ))}
      <span className="text-white text-sm font-semibold ml-1">
        {rating.toFixed(2)}
      </span>
    </div>
  );
}

/* 🧾 Review Card */
function ReviewCard({ review }: { review: (typeof REVIEWS)[0] }) {
  return (
    <div
      className="
        flex flex-col rounded-2xl overflow-hidden shadow-md
        w-full sm:flex-1
        min-w-full sm:min-w-0
      "
    >
      {/* TOP */}
      <div className="px-5 py-4 bg-[#0d1f2d]">
        <StarRating rating={review.rating} />

        <p className="text-white font-bold mt-2 text-sm">
          {review.title}
        </p>

        {review.isOrganic && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className="text-gray-400 text-sm">👤</span>
            <span className="text-gray-400 text-xs">
              Organic review
            </span>
          </div>
        )}
      </div>

      {/* BOTTOM */}
      <div className="bg-white px-5 py-5 flex flex-col justify-between flex-1">
        <p className="text-gray-700 text-sm leading-relaxed">
          {review.body}
        </p>

        <div className="mt-6">
          {review.author && (
            <p className="text-gray-900 font-bold text-sm">
              {review.author}
            </p>
          )}
          <p className="text-gray-900 font-bold text-sm">
            {review.date}
          </p>
        </div>
      </div>
    </div>
  );
}

/* 🎠 MAIN CAROUSEL */
export default function ReviewsCarousel() {
  const [page, setPage] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = (nextPage: number) => {
    if (animating) return;

    setAnimating(true);
    setVisible(false);

    setTimeout(() => {
      setPage(nextPage);
      setVisible(true);

      setTimeout(() => setAnimating(false), TRANSITION_MS);
    }, TRANSITION_MS);
  };

  const goPrev = () => {
    const prev = (page - 1 + TOTAL_PAGES) % TOTAL_PAGES;
    goTo(prev);
  };

  const goNext = () => {
    const next = (page + 1) % TOTAL_PAGES;
    goTo(next);
  };

  const animatingRef = useRef(false);
  const pageRef = useRef(page);

  useEffect(() => {
  animatingRef.current = animating;
}, [animating]);

useEffect(() => {
  pageRef.current = page;
}, [page]);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      const nextPage = (pageRef.current + 1) % TOTAL_PAGES;

      if (!animatingRef.current) {
        setVisible(false);

        setTimeout(() => {
          setPage(nextPage);
          setVisible(true);
          setTimeout(() => setAnimating(false), TRANSITION_MS);
        }, TRANSITION_MS);

        setAnimating(true);
      }
    }, AUTO_ADVANCE_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [page, animating]);

  const visibleReviews = REVIEWS.slice(
    page * CARDS_PER_VIEW,
    page * CARDS_PER_VIEW + CARDS_PER_VIEW
  );

  return (
    <section className="w-full bg-white py-14 px-4">

      {/* HEADER */}
      <div className="text-center mb-12">
        <h2 className="text-black text-3xl font-bold mb-5">
          Verified Customer Reviews
        </h2>
        <p className="text-black">Excellent</p>
        <p className="text-black">
          <b>4.90</b> rating based on <u><b>298</b> reviews</u>
        </p>
      </div>

      {/* CAROUSEL */}
      <div className="flex items-center gap-4 max-w-5xl mx-auto">

        {/* LEFT */}
        <button
          onClick={goPrev}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center"
        >
          ‹
        </button>

        {/* CARDS WRAPPER (FIXED MOBILE OVERFLOW) */}
        <div
          className="
            flex gap-4 flex-1
            overflow-hidden
            sm:overflow-visible
          "
          style={{
            opacity: visible ? 1 : 0,
            transition: `opacity ${TRANSITION_MS}ms ease`,
          }}
        >
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* RIGHT */}
        <button
          onClick={goNext}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center"
        >
          ›
        </button>

      </div>
    </section>
  );
}