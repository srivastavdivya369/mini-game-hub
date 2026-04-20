import React, { useState, useEffect, useCallback, useMemo } from "react";
import CardGrid from "./CardGrid";
import Scoreboard from "../Scoreboard";

const EMOJIS = ["🐶", "🦊", "🐸", "🦋", "🌸", "🍕", "⚡", "🎸"];

function buildDeck() {
  return [...EMOJIS, ...EMOJIS]
    .sort(() => Math.random() - 0.5)
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
}

export default function MemoryGame({ navigate, storage }) {
  const [cards, setCards] = useState(() => buildDeck());
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);
  const [confettiDots, setConfettiDots] = useState([]);

  const mem = storage.getGame("memoryGame");

  // Count matched pairs
  const matchedCount = useMemo(
    () => cards.filter((c) => c.matched).length / 2,
    [cards]
  );

  // Check win
  useEffect(() => {
    if (matchedCount === EMOJIS.length && !won) {
      setWon(true);
      const best = mem.bestScore;
      if (!best || moves < best) {
        storage.setGame("memoryGame", { bestScore: moves });
      }
      // Confetti burst
      const dots = Array.from({ length: 14 }, (_, k) => ({
        id: k,
        left: `${Math.random() * 90 + 5}%`,
        top: `${Math.random() * 60 + 10}%`,
        color: ["#6366F1", "#10B981", "#F97316", "#FBBF24"][k % 4],
        delay: `${(Math.random() * 0.3).toFixed(2)}s`,
      }));
      setConfettiDots(dots);
      setTimeout(() => setConfettiDots([]), 900);
    }
  }, [matchedCount, won, moves, mem.bestScore, storage]);

  const handleCardClick = useCallback(
    (i) => {
      if (locked || cards[i].flipped || cards[i].matched) return;

      // Flip the clicked card
      setCards((prev) =>
        prev.map((c, idx) => (idx === i ? { ...c, flipped: true } : c))
      );

      setFlippedIndices((prev) => {
        const next = [...prev, i];

        if (next.length === 2) {
          setMoves((m) => m + 1);
          setLocked(true);

          const [a, b] = next;
          setTimeout(() => {
            setCards((prevCards) => {
              const isMatch = prevCards[a].emoji === prevCards[b].emoji;
              return prevCards.map((c, idx) => {
                if (idx === a || idx === b) {
                  return isMatch
                    ? { ...c, flipped: true, matched: true }
                    : { ...c, flipped: false };
                }
                return c;
              });
            });
            setFlippedIndices([]);
            setLocked(false);
          }, isMatch(cards, a, b) ? 400 : 700);

          return next;
        }

        return next;
      });
    },
    [locked, cards]
  );

  function isMatch(cardArr, a, b) {
    return cardArr[a].emoji === cardArr[b].emoji;
  }

  const startNewGame = () => {
    setCards(buildDeck());
    setFlippedIndices([]);
    setMoves(0);
    setLocked(false);
    setWon(false);
    storage.setGame("memoryGame", {
      gamesPlayed: (mem.gamesPlayed || 0) + 1,
    });
  };

  // Increment gamesPlayed on mount (first game)
  useEffect(() => {
    storage.setGame("memoryGame", {
      gamesPlayed: (storage.getGame("memoryGame").gamesPlayed || 0) + 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const latestMem = storage.getGame("memoryGame");

  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-1 text-sm text-gray-500 bg-white border border-gray-200 px-3 py-2 rounded-lg active:scale-95 transition-transform"
        >
          ← Home
        </button>
        <h1 className="flex-1 text-center text-lg font-semibold text-gray-900">
          Memory Cards
        </h1>
        <button
          onClick={startNewGame}
          className="text-sm bg-emerald-600 text-white px-3 py-2 rounded-lg active:scale-95 transition-transform"
        >
          New
        </button>
      </div>

      {/* Scoreboard */}
      <Scoreboard
        stats={[
          { label: "Moves", value: moves },
          {
            label: "Best",
            value: latestMem.bestScore || "—",
            color: "text-emerald-600",
          },
          { label: "Played", value: latestMem.gamesPlayed || 1 },
        ]}
      />

      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-gray-400 mb-1 px-1">
        <span>{matchedCount} / {EMOJIS.length} pairs found</span>
        {won && (
          <span className="text-emerald-600 font-semibold">
            Completed in {moves} moves! 🎉
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full mb-1 overflow-hidden">
        <div
          className="h-full bg-emerald-400 rounded-full transition-all duration-300"
          style={{ width: `${(matchedCount / EMOJIS.length) * 100}%` }}
        />
      </div>

      {/* Grid with confetti */}
      <div className="relative">
        <CardGrid cards={cards} onCardClick={handleCardClick} />
        {confettiDots.map((dot) => (
          <div
            key={dot.id}
            className="absolute w-2 h-2 rounded-full pointer-events-none animate-confetti"
            style={{
              left: dot.left,
              top: dot.top,
              background: dot.color,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {won && (
        <button
          onClick={startNewGame}
          className="w-full mt-2 bg-emerald-600 text-white font-semibold py-3 rounded-xl active:scale-95 transition-transform"
        >
          Play Again
        </button>
      )}
    </div>
  );
}
