import { useState, useCallback } from "react";

const STORAGE_KEY = "miniGameHub_v1";

/**
 * Custom hook for persisting game data in localStorage.
 * Data shape:
 * {
 *   ticTacToe:  { wins, losses, draws },
 *   memoryGame: { bestScore, gamesPlayed }
 * }
 */
function loadAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAll(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota exceeded or private mode — fail silently
  }
}

export function useLocalStorage() {
  const [cache, setCache] = useState(() => loadAll());

  const getGame = useCallback(
    (game) => cache[game] || {},
    [cache]
  );

  const setGame = useCallback((game, updates) => {
    setCache((prev) => {
      const next = {
        ...prev,
        [game]: { ...(prev[game] || {}), ...updates },
      };
      saveAll(next);
      return next;
    });
  }, []);

  const resetGame = useCallback((game) => {
    setCache((prev) => {
      const next = { ...prev, [game]: {} };
      saveAll(next);
      return next;
    });
  }, []);

  return { getGame, setGame, resetGame };
}
