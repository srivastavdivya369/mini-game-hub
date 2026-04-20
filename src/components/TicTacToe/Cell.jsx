import React, { useEffect, useRef } from "react";

/**
 * TTT Cell
 * Props:
 *   value: "X" | "O" | null
 *   isWinner: boolean
 *   onClick: () => void
 */
export default function Cell({ value, isWinner, onClick }) {
  const ref = useRef(null);

  // Re-trigger pop animation each time value is set
  useEffect(() => {
    if (!value || !ref.current) return;
    const el = ref.current;
    el.classList.remove("animate-pop-in");
    void el.offsetWidth; // reflow
    el.classList.add("animate-pop-in");
  }, [value]);

  const colorClass =
    value === "X"
      ? "text-indigo-600"
      : value === "O"
      ? "text-orange-500"
      : "text-transparent";

  const winClass = isWinner
    ? "bg-indigo-50 border-indigo-400 animate-win-pulse"
    : "bg-white border-gray-200";

  return (
    <button
      ref={ref}
      onClick={onClick}
      disabled={!!value}
      className={`aspect-square rounded-xl border flex items-center justify-center text-4xl font-semibold
        transition-colors active:scale-90
        ${colorClass} ${winClass} disabled:cursor-default cursor-pointer`}
      aria-label={value || "empty cell"}
    >
      {value}
    </button>
  );
}
