import React from "react";

/**
 * Scoreboard — generic stat grid.
 * Props:
 *   stats: Array<{ label: string, value: string|number, color?: string }>
 */
export default function Scoreboard({ stats }) {
  return (
    <div
      className="grid gap-2 mb-3"
      style={{ gridTemplateColumns: `repeat(${stats.length}, 1fr)` }}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-gray-100 rounded-xl p-3 text-center"
        >
          <div
            className={`text-2xl font-semibold ${s.color || "text-gray-900"}`}
          >
            {s.value}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
