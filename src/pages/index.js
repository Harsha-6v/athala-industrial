import Layout from "../components/Layout";
import categories from "../data/categories.json";
import products from "../data/products.json";
import Link from "next/link";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

// Import Swiper components and styles
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);

  // Find the full object for the selected category
  const selectedCategoryObject = categories.find(c => c.id === selectedCategory);

  // --- CORRECTED LOGIC ---
  // 1. Get all sub-category IDs from the selected main category
  const subCategoryIds = selectedCategoryObject?.subCategories.map(sub => sub.id) || [];
  
  // 2. Filter products where the product's subCategory is in our list of IDs
  const filteredProducts = products.filter(p => subCategoryIds.includes(p.subCategory));

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
        <div className="max-w-6xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
            Powering Businesses with Reliable Electrical Appliances
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            Athala provides bulk supply of electrical appliances to shops,
            industries, and institutions.
          </p>
        </div>
      </section>

      {/* Explore Our Range of Products Section */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center" style={{ color: 'var(--color-primary)' }}>
          Explore Our Range of Products
        </h2>
        {/* Category Icons */}
        <div className="flex justify-center flex-wrap gap-8 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4 rounded-lg text-center transition-transform transform hover:scale-105 ${selectedCategory === cat.id ? 'shadow-xl' : ''}`}
              style={selectedCategory === cat.id ? { 
                  backgroundColor: 'rgba(255, 255, 255, 0.3)', 
                  backdropFilter: 'blur(10px)', 
                  border: '1px solid rgba(255, 255, 255, 0.2)' 
              } : { backgroundColor: 'transparent' }}
            >
              <img 
                src={cat.icon} 
                alt={cat.name} 
                className="w-16 h-16 mx-auto mb-2 object-contain"
              />
              <h3 className="font-semibold" style={{ color: 'var(--color-text)' }}>{cat.name}</h3>
            </button>
          ))}
        </div>

        {/* Header for Product Carousel */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
            {selectedCategoryObject?.name}
          </h3>
          
        </div>

        {/* Product Carousel using Swiper */}
        <div>
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 },
            }}
            className="pb-4"
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <SwiperSlide key={product.id} className="h-full">
                  <ProductCard product={product} />
                </SwiperSlide>
              ))
            ) : (
              <div className="w-full text-center py-10">
                <p className="text-gray-600">No products found in this category.</p>
              </div>
            )}
          </Swiper>
        </div>
      </section>

      {/* CTA Section (remains the same) */}
      <section className="py-16" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>Partner with Athala</h2>
          <p className="mb-8 text-gray-700">
            We supply top-quality electrical appliances in bulk for shops,
            industries, and projects.
          </p>
          <Link
            href="/contact"
            className="inline-block text-white px-8 py-3 rounded-lg font-semibold shadow-lg transition duration-300 transform hover:-translate-y-1"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </Layout>
  );
}