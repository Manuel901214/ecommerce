import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Heart, Truck, Shield, ChevronRight, Plus, Minus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import ProductCard from '../components/products/ProductCard';
import useCartStore from '../stores/useCartStore';
import useFavoritesStore from '../stores/useFavoritesStore';
import { products } from '../data/mockData';
import { toast } from '../hooks/use-toast';

const ProductDetail = () => {
  const { slug } = useParams();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const product = products.find((p) => p.slug === slug);
  const relatedProducts = products
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 6);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Producto no encontrado</h2>
          <Link to="/" className="text-orange-600 hover:text-orange-700">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(product.id);

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast({
      title: 'Producto agregado',
      description: `${product.name} se agregó al carrito`,
    });
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product);
    toast({
      title: favorite ? 'Eliminado de favoritos' : 'Agregado a favoritos',
      description: favorite
        ? 'El producto se eliminó de tus favoritos'
        : 'El producto se agregó a tus favoritos',
    });
  };

  const formatPrice = (price) => {
    return `Q${price.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-orange-600">Inicio</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to={`/categoria/${product.category}`} className="hover:text-orange-600">
            {product.category}
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Image */}
            <div className="relative">
              <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-8"
                />
              </div>
              {product.discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1">
                  {product.discount}% OFF
                </Badge>
              )}
            </div>

            {/* Info */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              {product.reviews > 0 && (
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">({product.reviews} opiniones)</span>
                </div>
              )}

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold text-red-600">
                    {formatPrice(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.badges.map((badge, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-green-600 border-green-600"
                  >
                    {badge === 'Envío GRATIS' && <Truck className="h-4 w-4 mr-1" />}
                    {badge}
                  </Badge>
                ))}
                {product.inStock && (
                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                    En stock
                  </Badge>
                )}
              </div>

              <Separator className="my-6" />

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cantidad
                </label>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <Button variant="outline" size="icon" onClick={incrementQuantity}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mb-6">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-lg py-6"
                >
                  Agregar al carrito
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleToggleFavorite}
                  className="py-6 px-6"
                >
                  <Heart
                    className={`h-6 w-6 ${
                      favorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                    }`}
                  />
                </Button>
              </div>

              {/* Benefits */}
              <div className="space-y-3 border-t pt-6">
                <div className="flex items-center space-x-3 text-gray-700">
                  <Truck className="h-5 w-5 text-green-600" />
                  <span>Envío a todo Guatemala</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>Garantía oficial del fabricante</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">Descripción</TabsTrigger>
              <TabsTrigger value="specifications">Especificaciones</TabsTrigger>
              <TabsTrigger value="reviews">Opiniones</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="py-4">
              <p className="text-gray-700 leading-relaxed">
                {product.name} es un producto de alta calidad que ofrece excelente rendimiento
                y durabilidad. Ideal para uso diario con las mejores características del
                mercado.
              </p>
            </TabsContent>
            <TabsContent value="specifications" className="py-4">
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Marca:</span>
                  <span className="font-medium">Original</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Condición:</span>
                  <span className="font-medium">Nuevo</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Garantía:</span>
                  <span className="font-medium">1 año</span>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="py-4">
              <div className="text-center py-8">
                <p className="text-gray-600">Este producto tiene {product.reviews} opiniones</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">
                  {product.rating} <Star className="inline h-6 w-6 fill-yellow-400 text-yellow-400" />
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Productos relacionados</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;