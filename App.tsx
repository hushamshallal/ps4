import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import GameCard from './components/GameCard';
import GameModal from './components/GameModal';
import CategoryFilter from './components/CategoryFilter';
import { GAMES_LIST } from './constants';
import type { Game } from './types';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');

  const categories = useMemo(() => ['الكل', ...new Set(GAMES_LIST.map(game => game.category))], []);

  const handleGameClick = (game: Game) => {
    setSelectedGame(game);
  };

  const handleCloseModal = () => {
    setSelectedGame(null);
  };

  const filteredGames = useMemo<Game[]>(() => {
    return GAMES_LIST
      .filter(game => selectedCategory === 'الكل' || game.category === selectedCategory)
      .filter(game => game.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, selectedCategory]);

  // Effect to lock body scroll when modal is open
  useEffect(() => {
    if (selectedGame) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    // Cleanup function
    return () => {
        document.body.style.overflow = 'auto';
    };
  }, [selectedGame]);

  return (
    <div className="bg-transparent min-h-screen text-white">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6 sm:space-y-8">
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        <div className="mt-8 sm:mt-12">
           <h2 className="text-xl font-bold text-gray-300 mb-4 sm:mb-6 border-b-2 border-gray-700 pb-2">الألعاب المتوفرة</h2>
            {filteredGames.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {filteredGames.map((game, index) => (
                  <GameCard 
                    key={game.id} 
                    game={game} 
                    onClick={() => handleGameClick(game)}
                    style={{ animationDelay: `${index * 50}ms` }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <h2 className="text-2xl font-bold text-gray-400">لم يتم العثور على ألعاب</h2>
                <p className="text-gray-500 mt-2">حاول تغيير مصطلحات البحث أو الفئة.</p>
              </div>
            )}
        </div>
      </main>

      <GameModal game={selectedGame} onClose={handleCloseModal} />
    </div>
  );
}

export default App;