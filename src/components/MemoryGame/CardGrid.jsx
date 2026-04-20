import React from "react";
import Card from "./Card";

/**
 * Memory Card Grid
 * Props:
 *   cards: Array<{ id, emoji, flipped, matched }>
 *   onCardClick: (index: number) => void
 */
export default function CardGrid({ cards, onCardClick }) {
  return (
    <div className="grid grid-cols-4 gap-2 my-3">
      {cards.map((card, i) => (
        <Card
          key={card.id}
          emoji={card.emoji}
          isFlipped={card.flipped}
          isMatched={card.matched}
          onClick={() => onCardClick(i)}
        />
      ))}
    </div>
  );
}
