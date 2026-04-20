import React, { useRef, useEffect } from "react";

/**
 * Memory Card
 * Props:
 *   emoji: string
 *   isFlipped: boolean
 *   isMatched: boolean
 *   onClick: () => void
 */
export default function Card({ emoji, isFlipped, isMatched, onClick }) {
  const ref = useRef(null);

  // Trigger match-bounce animation once per match
  useEffect(() => {
    if (!isMatched || !ref.current) return;
    const el = ref.current;
    el.classList.remove("animate-match-bounce");
    void el.offsetWidth;
    el.classList.add("animate-match-bounce");
  }, [isMatched]);

  const flippedClass = isFlipped || isMatched ? "rotate-y-180" : "";
  const matchedBack = isMatched
    ? "bg-emerald-50 border-emerald-400"
    : "bg-white border-gray-200";

  return (
    <div
      ref={ref}
      className={`aspect-square perspective-800 cursor-pointer`}
      onClick={onClick}
      aria-label={isFlipped || isMatched ? emoji : "hidden card"}
    >
      <div
        className={`relative w-full h-full transform-style-3d card-flip ${flippedClass}`}
      >
        {/* Front (hidden face) */}
        <div className="absolute inset-0 backface-hidden bg-gray-100 border border-gray-200 rounded-xl flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="12" height="12" rx="3" stroke="#D1D5DB" strokeWidth="1.5" />
            <line x1="1" y1="5" x2="13" y2="5" stroke="#D1D5DB" strokeWidth="1" />
            <line x1="5" y1="1" x2="5" y2="5" stroke="#D1D5DB" strokeWidth="1" />
          </svg>
        </div>

        {/* Back (emoji face) */}
        <div
          className={`absolute inset-0 backface-hidden rotate-y-180 border rounded-xl flex items-center justify-center text-2xl ${matchedBack}`}
        >
          {emoji}
        </div>
      </div>
    </div>
  );
}
