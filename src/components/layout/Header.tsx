import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, ChevronDown } from 'lucide-react';
import { Button } from '../ui';
import useCartStore from '@/stores/useCartStore';
import useFavoritesStore from '@/stores/useFavoritesStore';
import useUserStore from '@/stores/useUserStore';
import { categories } from '@/data/mockData';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCategories, setShowCategories] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());
  const favorites = useFavoritesStore((state) => state.favorites);
  const { user, isAuthenticated } = useUserStore();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-white rounded-lg p-1.5">
                <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="#FF6B35"/>
                  <path d="M15 18 L18 15 L21 18 M25 18 L28 15 L31 18" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M15 25 Q20 30 25 25" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none"/>
                  <circle cx="18" cy="20" r="1.5" fill="#000"/>
                  <circle cx="28" cy="20" r="1.5" fill="#000"/>
                </svg>
              </div>
              <span className="text-2xl font-bold">KEMIK</span>
            </Link>

            {/* Categories Button */}
            <div className="relative">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20 transition-colors"
                onClick={() => setShowCategories(!showCategories)}
              >
                <Menu className="mr-2 h-5 w-5" />
                Categorías
              </Button>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar en Kemik"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 pr-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-300 transition-shadow"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-md transition-colors"
                >
                  <Search className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </form>

            {/* Right Icons */}
            <div className="flex items-center space-x-6">
              <Link
                to="/favorites"
                className="relative hover:scale-110 transition-transform"
              >
                <Heart className="h-6 w-6" />
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <Link
                to={isAuthenticated ? '/my-account' : '/login'}
                className="flex items-center space-x-1 hover:scale-110 transition-transform"
              >
                <User className="h-6 w-6" />
                <span className="text-sm">
                  {isAuthenticated ? user?.name || 'Mi cuenta' : 'Mi cuenta'}
                </span>
              </Link>

              <Link
                to="/cart"
                className="relative hover:scale-110 transition-transform"
              >
                <ShoppingCart className="h-6 w-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-6 py-2.5 text-sm">
            <Link to="/ofertas" className="hover:text-yellow-300 transition-colors">
              Ofertas
            </Link>
            <Link to="/envios" className="hover:text-yellow-300 transition-colors">
              Envíos
            </Link>
            <Link to="/lo-nuevo" className="hover:text-yellow-300 transition-colors">
              Lo + nuevo
            </Link>
            <Link to="/gift-card" className="hover:text-yellow-300 transition-colors">
              Gift Card
            </Link>
            <Link to="/vende-en-kemik" className="hover:text-yellow-300 transition-colors">
              Vende en Kemik
            </Link>
            <div className="relative group">
              <button className="flex items-center hover:text-yellow-300 transition-colors">
                Ayuda
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
            </div>
            <Link to="/app" className="hover:text-yellow-300 transition-colors">
              + 100mil descargas del App
            </Link>
            <Link to="/cotizador-amazon" className="hover:text-yellow-300 transition-colors">
              Cotizador Amazon
            </Link>
          </nav>
        </div>
      </div>

      {/* Categories Dropdown */}
      {showCategories && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t z-40">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-5 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/categoria/${category.slug}`}
                  className="flex flex-col items-center p-3 rounded-lg hover:bg-gray-100 transition-colors"
                  onClick={() => setShowCategories(false)}
                >
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm text-center text-gray-700">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;