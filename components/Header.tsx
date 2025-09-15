import React from 'react';
import { GamepadIcon } from './icons/GamepadIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/70 backdrop-blur-lg shadow-lg sticky top-0 z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16 sm:h-20">
          <GamepadIcon className="w-8 h-8 text-blue-400" />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white ms-4 text-center">
            متجر ألعاب بلايستيشن 4
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;