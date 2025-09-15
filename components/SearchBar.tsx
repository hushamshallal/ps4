
import React from 'react';
import { SearchIcon } from './icons/SearchIcon';

interface SearchBarProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="relative max-w-lg mx-auto">
      <div className="absolute inset-y-0 start-0 flex items-center ps-3 sm:ps-4 pointer-events-none">
        <SearchIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="ابحث عن لعبة..."
        className="w-full p-3 ps-10 sm:p-4 sm:ps-12 text-sm text-white bg-gray-800 border border-gray-700 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300"
      />
    </div>
  );
};

export default SearchBar;