import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Zap, Truck, Heart } from 'lucide-react';
import { Button, Badge } from '../ui';
import useFavoritesStore from '@/stores/useFavoritesStore';
import useCartStore from '@/stores/useCartStore';

const ProductCard = ({ product }) => {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const addItem = useCartStore((state) => state.addItem);
  const favorite = isFavorite(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product);
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    toggleFavorite(product);
  };

  const formatPrice = (price) => {
    return `Q${price.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <Link to={`/producto/${product.slug}`} className="group">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-red-500 text-white font-bold text-xs px-2 py-1">
                {product.discount}% off
              </Badge>
            </div>
          )}

          {/* Favorite Button */}
          <button
            onClick={handleToggleFavorite}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <Heart
              className={`h-5 w-5 ${favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
            />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-sm text-gray-800 line-clamp-2 mb-2 min-h-[40px]">
            {product.name}
          </h3>

          {/* Rating */}
          {product.reviews > 0 && (
            <div className="flex items-center space-x-1 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">{product.reviews} opiniones</span>
            </div>
          )}

          {/* Price */}
          <div className="mb-3">
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-red-600">
                {formatPrice(product.price).split('.')[0]}
              </span>
              <span className="text-lg font-bold text-red-600">
                .{formatPrice(product.price).split('.')[1]}
              </span>
            </div>
            {product.oldPrice && (
              <div className="text-sm text-gray-500 line-through">
                {formatPrice(product.oldPrice)}
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.badges.includes('Envío GRATIS') && (
              <Badge variant="outline" className="text-xs text-green-600 border-green-600">
                Envío GRATIS
              </Badge>
            )}
            {product.badges.includes('Entrega rápida') && (
              <Badge className="text-xs bg-green-600 text-white">
                <Zap className="h-3 w-3 mr-1" />
                Entrega rápida
              </Badge>
            )}
            {product.badges.includes('Internacional') && (
              <Badge variant="outline" className="text-xs text-blue-600 border-blue-600">
                Internacional
              </Badge>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            className="w-full mt-auto bg-orange-500 hover:bg-orange-600 text-white transition-colors"
          >
            Agregar al carrito
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;