import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';
import { Button } from '../components/ui/button';
import useFavoritesStore from '../stores/useFavoritesStore';

const Favorites = () => {
  const { favorites, clearFavorites } = useFavoritesStore();

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <Heart className="h-24 w-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No tienes favoritos</h2>
            <p className="text-gray-600 mb-8">
              Aún no has agregado ningún producto a tus favoritos
            </p>
            <Link to="/">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Explorar productos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mis Favoritos</h1>
          <Button
            variant="outline"
            onClick={clearFavorites}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            Limpiar favoritos
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;