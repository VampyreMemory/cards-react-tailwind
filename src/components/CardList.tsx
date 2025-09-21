import React, { useState } from "react";
import Card from "./Card";

interface CardData {
  titulo: string;
  descricao: string;
  corFundo: string;
}

const CardList: React.FC = () => {
  const [cards, setCards] = useState<CardData[]>([
    {
      titulo: "Card 1",
      descricao: "Ao clicar vc muda de cor",
      corFundo: "#1f2937",
    },
    {
      titulo: "Card 2",
      descricao: "Ao clicar vc muda de cor",
      corFundo: "#374151",
    },
    {
      titulo: "Card 3",
      descricao: "Ao clicar vc muda de cor",
      corFundo: "#4b5563",
    },
  ]);

  const mudarCor = (index: number) => {
    const novasCores = [
      "#f87171",
      "#60a5fa",
      "#34d399",
      "#fca5a5",
      "#fef08a",
      "#fb923c",
      "#fcd34d",
      "#a3e635",
      "#4ade80",
      "#22d3ee",
      "#818cf8",
      "#c084fc",
      "#e879f9",
      "#f472b6",
      "#f9a8d4",
      "#fbbf24",
      "#38bdf8",
      "#a78bfa",
      "#22c55e",
      "#f871b8",
    ];

    setCards((prev) =>
      prev.map((card, i) =>
        i === index
          ? {
              ...card,
              corFundo:
                novasCores[Math.floor(Math.random() * novasCores.length)],
            }
          : card
      )
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <Card
          key={i}
          titulo={card.titulo}
          descricao={card.descricao}
          corFundo={card.corFundo}
          aoClicar={() => mudarCor(i)}
        />
      ))}
    </div>
  );
};

export default CardList;
