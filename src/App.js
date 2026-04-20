import React, { useState } from "react";
import Home from "./components/Home/Home";
import TicTacToe from "./components/TicTacToe/TicTacToe";
import MemoryGame from "./components/MemoryGame/MemoryGame";
import { useLocalStorage } from "./hooks/useLocalStorage";

export type Screen = "home" | "ttt" | "memory";

export default function App() {
  const [screen, setScreen] = useState("home");
  const storage = useLocalStorage();

  const navigate = (s) => setScreen(s);

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center py-4 px-2">
      <div className="w-full max-w-sm">
        {screen === "home" && (
          <Home navigate={navigate} storage={storage} />
        )}
        {screen === "ttt" && (
          <TicTacToe navigate={navigate} storage={storage} />
        )}
        {screen === "memory" && (
          <MemoryGame navigate={navigate} storage={storage} />
        )}
      </div>
    </div>
  );
}
