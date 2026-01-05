import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import { products, categories } from '../data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';

const ProductList = () => {
  const { categorySlug } = useParams();
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);
  const [showOnlyFreeShipping, setShowOnlyFreeShipping] = useState(false);

  const category = categories.find((cat) => cat.slug === categorySlug);

  const filteredProducts = useMemo(() => {
    let filtered = categorySlug
      ? products.filter((p) => p.category === categorySlug)
      : products;

    // Filter by price range
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Filter by in stock
    if (showOnlyInStock) {
      filtered = filtered.filter((p) => p.inStock);
    }

    // Filter by free shipping
    if (showOnlyFreeShipping) {
      filtered = filtered.filter((p) => p.badges.includes('Envío GRATIS'));
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        filtered = [...filtered].sort((a, b) => b.discount - a.discount);
        break;
      default:
        break;
    }

    return filtered;
  }, [categorySlug, sortBy, priceRange, showOnlyInStock, showOnlyFreeShipping]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {category ? category.name : 'Todos los productos'}
          </h1>
          <p className="text-gray-600">{filteredProducts.length} productos encontrados</p>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Filtros</h3>

              {/* Price Range */}
              <div className="mb-6">
                <Label className="text-sm font-medium mb-3 block">Rango de precio</Label>
                <Slider
                  min={0}
                  max={20000}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Q{priceRange[0]}</span>
                  <span>Q{priceRange[1]}</span>
                </div>
              </div>

              {/* In Stock Filter */}
              <div className="flex items-center space-x-2 mb-4">
                <Checkbox
                  id="in-stock"
                  checked={showOnlyInStock}
                  onCheckedChange={setShowOnlyInStock}
                />
                <Label htmlFor="in-stock" className="text-sm cursor-pointer">
                  Solo en stock
                </Label>
              </div>

              {/* Free Shipping Filter */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="free-shipping"
                  checked={showOnlyFreeShipping}
                  onCheckedChange={setShowOnlyFreeShipping}
                />
                <Label htmlFor="free-shipping" className="text-sm cursor-pointer">
                  Envío gratis
                </Label>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Ordenar por:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Destacados</SelectItem>
                    <SelectItem value="price-low">Precio: Menor a mayor</SelectItem>
                    <SelectItem value="price-high">Precio: Mayor a menor</SelectItem>
                    <SelectItem value="rating">Mejor valorados</SelectItem>
                    <SelectItem value="discount">Mayor descuento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <p className="text-gray-600 text-lg">No se encontraron productos</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;