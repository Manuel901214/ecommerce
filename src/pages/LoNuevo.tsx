import React from 'react';
import { products } from '../data/mockData';
import ProductCard from '../components/products/ProductCard';
import { Sparkles, TrendingUp, Clock } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const LoNuevo = () => {
  // Simulate new products (latest products)
  const newProducts = products.slice(0, 16);
  const trendingProducts = products.slice(0, 8);
  const justArrivedProducts = products.slice(8, 16);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="h-20 w-20 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-4">Lo + Nuevo</h1>
            <p className="text-xl">
              Descubre los productos más recientes y las últimas tendencias
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Highlight Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-2xl p-8 mb-12 text-center">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Clock className="h-8 w-8" />
            <h2 className="text-3xl font-bold">Recién llegados</h2>
          </div>
          <p className="text-lg">
            ¡Más de 100 productos nuevos cada semana!
          </p>
        </div>

        {/* Trending Section */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Tendencias del momento</h2>
              <p className="text-gray-600">Los productos más buscados esta semana</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Just Arrived Section */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Badge className="bg-green-600 text-white text-lg px-4 py-2 mr-3">
              NUEVO
            </Badge>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Recién llegados</h2>
              <p className="text-gray-600">Los últimos productos que llegaron a nuestra tienda</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {justArrivedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* All New Products */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Todos los productos nuevos</h2>
              <p className="text-gray-600">{newProducts.length} productos</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Categories Preview */}
        <section className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Explora por categoría
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-6 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl mb-2">📱</div>
              <h3 className="font-semibold">Tecnología</h3>
              <p className="text-sm text-gray-600">Nuevos lanzamientos</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl mb-2">🎮</div>
              <h3 className="font-semibold">Gaming</h3>
              <p className="text-sm text-gray-600">Últimos juegos</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl mb-2">🏠</div>
              <h3 className="font-semibold">Hogar</h3>
              <p className="text-sm text-gray-600">Novedades</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-100 to-teal-100 rounded-lg hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl mb-2">💄</div>
              <h3 className="font-semibold">Belleza</h3>
              <p className="text-sm text-gray-600">Productos nuevos</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoNuevo;