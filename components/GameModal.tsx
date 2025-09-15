import React, { useState, useEffect } from 'react';
import type { Game } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { ImagePlaceholderIcon } from './icons/ImagePlaceholderIcon';

interface GameModalProps {
  game: Game | null;
  onClose: () => void;
}

const GameModal: React.FC<GameModalProps> = ({ game, onClose }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    // Reset image error state when game changes
    if (game) {
      setImageError(false);
    }
  }, [game]);

  if (!game) {
    return null;
  }
  
  const handleImageError = () => {
    setImageError(true);
  };

  // Prevent closing modal when clicking on the content itself
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-gray-800 rounded-lg shadow-2xl max-w-md w-full relative overflow-hidden transform transition-all duration-300 scale-95 animate-scale-in"
        onClick={handleContentClick}
      >
        <button
          onClick={onClose}
          className="absolute top-3 end-3 text-gray-400 hover:text-white transition-colors z-10"
          aria-label="إغلاق"
        >
          <CloseIcon className="w-8 h-8" />
        </button>

        <div className="aspect-[3/4] w-full bg-gray-700 flex items-center justify-center">
           {imageError ? (
                <ImagePlaceholderIcon className="w-24 h-24 text-gray-500" />
            ) : (
                <img
                    src={game.imageUrl}
                    alt={game.name}
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                />
            )}
        </div>
        <div className="p-6 text-center bg-gray-900/50">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            {game.name}
          </h2>
        </div>
      </div>
      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default GameModal;
