import React from "react";

export default function Home({ navigate, storage }) {
  const ttt = storage.getGame("ticTacToe");
  const mem = storage.getGame("memoryGame");

  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Mini-Game Hub</h1>
          <p className="text-xs text-gray-400">Pick a game to play</p>
        </div>
      </div>

      {/* Game Cards */}
      <GameCard
        icon="♟"
        iconBg="bg-indigo-50"
        title="Tic-Tac-Toe"
        description="Classic X vs O on a 3×3 grid"
        stats={[
          { label: "🏆 Wins", value: ttt.wins || 0 },
          { label: "😣 Losses", value: ttt.losses || 0 },
          { label: "🤝 Draws", value: ttt.draws || 0 },
        ]}
        onClick={() => navigate("ttt")}
      />

      <GameCard
        icon="🧠"
        iconBg="bg-emerald-50"
        title="Memory Cards"
        description="Flip and match 8 emoji pairs"
        stats={[
          {
            label: "🎯 Best",
            value: mem.bestScore ? `${mem.bestScore} moves` : "—",
          },
          { label: "🎮 Played", value: mem.gamesPlayed || 0 },
        ]}
        onClick={() => navigate("memory")}
      />

      <p className="text-center text-xs text-gray-400 mt-4">
        Scores are saved to your browser
      </p>
    </div>
  );
}

function GameCard({ icon, iconBg, title, description, stats, onClick }) {
  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 p-4 mb-3 flex items-center gap-4 cursor-pointer active:scale-95 transition-transform shadow-sm"
      onClick={onClick}
    >
      <div
        className={`w-14 h-14 ${iconBg} rounded-xl flex items-center justify-center text-3xl flex-shrink-0`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h2 className="font-semibold text-gray-900 text-base">{title}</h2>
        <p className="text-xs text-gray-400 mb-2">{description}</p>
        <div className="flex gap-2 flex-wrap">
          {stats.map((s) => (
            <span
              key={s.label}
              className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full"
            >
              {s.label}: {s.value}
            </span>
          ))}
        </div>
      </div>
      <svg
        width="16"
        height="16"
        fill="none"
        viewBox="0 0 24 24"
        className="flex-shrink-0"
      >
        <path
          d="M9 18l6-6-6-6"
          stroke="#9CA3AF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
