import React, { useState } from 'react';
import type { Game } from '../types';
import { ImagePlaceholderIcon } from './icons/ImagePlaceholderIcon';

interface GameCardProps {
  game: Game;
  onClick: () => void;
  style?: React.CSSProperties;
}

const GameCard: React.FC<GameCardProps> = ({ game, onClick, style }) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <button
      onClick={onClick}
      className="group relative bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:ring-2 hover:ring-blue-500 text-start w-full animate-fade-in-up"
      aria-label={`View details for ${game.name}`}
      style={style}
    >
      <div className="aspect-[3/4] overflow-hidden bg-gray-700 flex items-center justify-center">
        {imageError ? (
          <ImagePlaceholderIcon className="w-16 h-16 text-gray-500" />
        ) : (
          <img
            src={game.imageUrl}
            alt={game.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
            onError={handleImageError}
          />
        )}
      </div>

      <div className="absolute top-2 end-2 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2 py-1 rounded-full">
        {game.category}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors truncate">
          {game.name}
        </h3>
      </div>
    </button>
  );
};

export default GameCard;