import Head from "next/head";
import Layout from "../components/Layout";
import Image from "next/image";
import ProductCard from "../components/ProductCard";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { IconSupply, IconSupport, IconQuality } from "../components/IconDictionary";
import Link from "next/link";

import productsData from "../data/products.json";
import categoriesData from "../data/categories.json";

export async function getStaticProps() {
  return {
    props: {
      products: productsData || [],
      categories: categoriesData || [],
    },
  };
}

export default function Home({ products = [], categories = [] }) {
  
  const [selectedCategory, setSelectedCategory] = useState(categories?.[0]?.id || "");
  const selectedCategoryObject = categories.find(c => c.id === selectedCategory);
  const subCategoryIds = selectedCategoryObject?.subCategories?.map(sub => sub.id) || [];
  const filteredProducts = products.filter(p => subCategoryIds.includes(p.subCategory));

  const features = [
    {
      icon: <IconSupply />,
      title: "Bulk Supply Chain",
      desc: "Optimized logistics for shops, industries, and large-scale projects."
    },
    {
      icon: <IconQuality />,
      title: "Premium Quality",
      desc: "Certified BLDC motors and EV components built for durability."
    },
    {
      icon: <IconSupport />,
      title: "Expert Support",
      desc: "Technical guidance and after-sales support for all partnerships."
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Athala | Industrial Electrical & EV Solutions</title>
        <meta
          name="description"
          content="Athala provides bulk supply of electrical appliances, BLDC motors, and EV components for shops, industries, and institutions."
        />
      </Head>

      {/* HERO SECTION */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center text-white overflow-hidden">
        {/* 1. Background Image */}
        <Image 
          src="/images/content/hero.jpg" 
          alt="Industrial Electrical Solutions"
          fill
          className="object-cover"
          priority 
        />

        {/* 2. Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6 tracking-widest text-[var(--color-accent)]">
              PREMIUM B2B SOLUTIONS
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">
              Powering The <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-blue-300">
                Future of Industry
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
              Your trusted partner for bulk electrical appliances,
              high-efficiency BLDC motors, and EV components. Built for
              performance, engineered for trust.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() =>
                  document
                    .getElementById("products-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-4 rounded-lg font-bold bg-[var(--color-accent)] text-white hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/30"
              >
                Explore Catalog
              </button>
              <Link
                href="/contact?mode=bulk" 
                className="px-8 py-4 rounded-lg font-bold text-white border border-white/20 hover:bg-white/10 backdrop-blur-md transition-all"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--color-primary)]">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products-section" className="max-w-7xl mx-auto py-20 px-6">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Explore Our Range
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select a category below to browse our specialized industrial
            inventory.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300 ${
                selectedCategory === cat.id
                  ? "shadow-lg scale-105 ring-2 ring-offset-2"
                  : "bg-white border-gray-200 hover:border-gray-400 hover:bg-gray-50 text-gray-600"
              }`}
              style={
                selectedCategory === cat.id
                  ? {
                      backgroundColor: "var(--color-primary)",
                      borderColor: "var(--color-primary)",
                      color: "white",
                    }
                  : {}
              }
            >
              {cat.icon && (
                <Image
                  src={cat.icon}
                  alt={cat.name}
                  width={24}
                  height={24}
                  className={`object-contain ${
                    selectedCategory === cat.id ? "brightness-200 contrast-0" : ""
                  }`} 
                />
              )}
              <span className="font-semibold">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Product Carousel */}
        <div className="relative px-4 md:px-12">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true, dynamicBullets: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-14 !px-2" 
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <SwiperSlide key={product.id} className="h-auto">
                  <div className="h-full py-2">
                    <ProductCard product={product} />
                  </div>
                </SwiperSlide>
              ))
            ) : (
              <div className="w-full text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">
                  No products found in this category currently.
                </p>
              </div>
            )}
          </Swiper>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 px-6">
        <div
          className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative text-center px-6 py-20"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Scale Your Inventory?
            </h2>
            <p className="mb-10 text-gray-200 text-lg max-w-2xl mx-auto">
              Join our network of successful dealerships and industries. Get
              exclusive B2B pricing and priority support.
            </p>
            <Link
              href="/contact?mode=dealership" 
              className="inline-block bg-white text-[var(--color-primary)] px-10 py-4 rounded-lg font-bold shadow-lg hover:bg-blue-50 transition-transform transform hover:-translate-y-1"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}