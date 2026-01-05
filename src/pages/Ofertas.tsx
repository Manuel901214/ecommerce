import React, { useState } from 'react';
import { products } from '../data/mockData';
import ProductCard from '../components/products/ProductCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Zap, TrendingUp } from 'lucide-react';

const Ofertas = () => {
  const [sortBy, setSortBy] = useState('discount');
  const [filterType, setFilterType] = useState('all');

  // Filter products with discounts
  let offerProducts = products.filter((p) => p.discount > 0);

  // Apply additional filters
  if (filterType === 'super-offers') {
    offerProducts = offerProducts.filter((p) => p.discount >= 20);
  } else if (filterType === 'flash') {
    offerProducts = offerProducts.filter((p) => p.badges.includes('Entrega rápida'));
  }

  // Sort products
  switch (sortBy) {
    case 'discount':
      offerProducts = [...offerProducts].sort((a, b) => b.discount - a.discount);
      break;
    case 'price-low':
      offerProducts = [...offerProducts].sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      offerProducts = [...offerProducts].sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-5xl font-bold mb-4">¡Super Ofertas!</h1>
          <p className="text-xl mb-6">
            Descuentos increíbles en miles de productos
          </p>
          <div className="flex items-center justify-center space-x-8 text-lg">
            <div className="flex items-center">
              <Zap className="h-6 w-6 mr-2" />
              <span>Hasta 50% OFF</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-6 w-6 mr-2" />
              <span>Envío gratis en compras mayores a Q299</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Filter Badges */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => setFilterType('all')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              filterType === 'all'
                ? 'bg-orange-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Todas las ofertas
          </button>
          <button
            onClick={() => setFilterType('super-offers')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              filterType === 'super-offers'
                ? 'bg-orange-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Super ofertas (+20% OFF)
          </button>
          <button
            onClick={() => setFilterType('flash')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              filterType === 'flash'
                ? 'bg-orange-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Zap className="inline h-4 w-4 mr-1" />
            Ofertas relámpago
          </button>
        </div>

        {/* Products Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {filterType === 'all' && 'Todas las ofertas'}
                {filterType === 'super-offers' && 'Super ofertas'}
                {filterType === 'flash' && 'Ofertas relámpago'}
              </h2>
              <p className="text-gray-600">{offerProducts.length} productos en oferta</p>
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="discount">Mayor descuento</SelectItem>
                <SelectItem value="price-low">Precio: Menor a mayor</SelectItem>
                <SelectItem value="price-high">Precio: Mayor a menor</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        {offerProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {offerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-gray-600 text-lg">No hay productos en esta categoría</p>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Ofertas actualizadas</h3>
            <p className="text-gray-600 text-sm">
              Nuevas ofertas todos los días. ¡No te las pierdas!
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Mejores precios</h3>
            <p className="text-gray-600 text-sm">
              Garantizamos los mejores precios del mercado
            </p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Badge className="text-2xl">%</Badge>
            </div>
            <h3 className="text-lg font-semibold mb-2">Descuentos exclusivos</h3>
            <p className="text-gray-600 text-sm">
              Descuentos especiales para miembros de Kemik
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ofertas;