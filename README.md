# Mini-Game Hub

A mobile-first React game hub featuring Tic-Tac-Toe and a Memory Card Game, with localStorage persistence and smooth animations.

## Features

- **Tic-Tac-Toe** — 3×3 grid, win detection, scoreboard (W/L/D), animated cells
- **Memory Cards** — 4×4 grid, 8 emoji pairs, flip/match logic, moves counter, best score
- **Persistence** — All scores saved to `localStorage` and survive page refresh
- **Animations** — Pop-in on TTT moves, win-pulse on winning line, 3D card flip, match bounce, confetti on win
- **Mobile-first** — Touch-safe (`user-select: none`, `tap-highlight: transparent`), max-width 384px

## Project Structure

```
src/
├── App.js                          # Top-level view router (home | ttt | memory)
├── index.js                        # React entry point
├── index.css                       # Tailwind + custom animation keyframes
├── hooks/
│   └── useLocalStorage.js          # Custom hook — read/write game data
└── components/
    ├── Scoreboard.jsx               # Shared stat-grid component
    ├── Home/
    │   └── Home.jsx                 # Home screen with game cards
    ├── TicTacToe/
    │   ├── TicTacToe.jsx            # Game logic + layout
    │   ├── Grid.jsx                 # 3×3 grid wrapper
    │   └── Cell.jsx                 # Individual cell with animation
    └── MemoryGame/
        ├── MemoryGame.jsx           # Game logic + layout
        ├── CardGrid.jsx             # 4×4 grid wrapper
        └── Card.jsx                 # Individual card with 3D flip
```

## localStorage Shape

```json
{
  "ticTacToe":  { "wins": 5, "losses": 2, "draws": 1 },
  "memoryGame": { "bestScore": 12, "gamesPlayed": 10 }
}
```

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Build for production
npm run build
```

## Requirements

- Node.js 16+
- React 18
- Tailwind CSS 3

## Tech Stack

- React 18 (functional components, hooks)
- Tailwind CSS 3 (utility-first styling)
- Custom `useLocalStorage` hook
- CSS `transform-style: preserve-3d` for card flip
- No external game libraries
