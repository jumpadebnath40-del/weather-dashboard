import React from 'react';
import { Link } from 'react-router-dom';
import { FiCloud, FiMenu } from 'react-icons/fi';
import { useState } from 'react';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';
import './Header.css';

function Header() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <FiCloud className="text-3xl text-blue-500" />
            <span className="text-2xl font-bold text-gray-800 dark:text-white">
              Weather Dashboard
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <SearchBar />
            <ThemeToggle />
            <Link
              to="/favorites"
              className="text-gray-800 dark:text-white hover:text-blue-500"
            >
              Favorites
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
