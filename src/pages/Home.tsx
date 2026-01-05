import React from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/home/HeroCarousel';
import CategoriesSection from '../components/home/CategoriesSection';
import ProductCard from '../components/products/ProductCard';
import { heroBanners, secondaryBanners, products } from '../data/mockData';
import { ChevronRight } from 'lucide-react';

const Home = () => {
  const recommendedProducts = products.slice(0, 12);
  const cellphones = products.filter((p) => p.category === 'celulares').slice(0, 12);
  const schoolProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex gap-4">
          {/* Main Carousel */}
          <div className="flex-1">
            <HeroCarousel banners={heroBanners} />
          </div>

          {/* Secondary Banners */}
          <div className="w-80 flex flex-col gap-4">
            {secondaryBanners.map((banner) => (
              <a
                key={banner.id}
                href={banner.link}
                className="block rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-auto object-cover"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <CategoriesSection />
      </section>

      {/* Kemishito Recomienda Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Kemishito recomienda <span className="text-3xl">😺</span>
          </h2>
          <Link
            to="/products-section/27"
            className="flex items-center text-orange-600 hover:text-orange-700 font-medium"
          >
            Ver todo
            <ChevronRight className="h-5 w-5 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Regresa a Clases Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">¡Regresa a Clases Preparado!</h2>
          <Link
            to="/categoria/utiles-escolares-oficina"
            className="flex items-center text-orange-600 hover:text-orange-700 font-medium"
          >
            Ver todo
            <ChevronRight className="h-5 w-5 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {schoolProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Celulares Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">¡Celulares!</h2>
            <p className="text-gray-600">¡Las mejores marcas!</p>
          </div>
          <Link
            to="/categoria/celulares"
            className="flex items-center text-orange-600 hover:text-orange-700 font-medium"
          >
            Ver todo
            <ChevronRight className="h-5 w-5 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {cellphones.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;