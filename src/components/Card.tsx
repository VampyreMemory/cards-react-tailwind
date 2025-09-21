import React from "react";
interface CardProps {
  titulo: string;
  descricao: string;
  corFundo: string;
  aoClicar?: () => void;
}

const Card: React.FC<CardProps> = ({
  titulo,
  descricao,
  corFundo,
  aoClicar,
}) => {
  return (
    <div
      className={`p-4 rouded-lg shadow-md text-white rounded`}
      style={{ backgroundColor: corFundo }}
    >
      <h2 className="text-xl font-bold mb-2">{titulo}</h2>
      <p className="mb-4">{descricao}</p>
      {aoClicar && (
        <button
          onClick={aoClicar}
          className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200"
        >
          Mude a Cor
        </button>
      )}
    </div>
  );
};

export default Card;
