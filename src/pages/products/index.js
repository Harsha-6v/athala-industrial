import Head from "next/head";
import Layout from "../../components/Layout";
import ProductCard from "../../components/ProductCard";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";

// Data import for build time only
import productsData from "../../data/products.json";

export async function getStaticProps() {
  return {
    props: {
      products: productsData
    }
  }
}

export default function ProductsPage({ products }) {
  const router = useRouter();
  const { search } = router.query;
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    if (search) {
      const lowerSearch = search.toLowerCase();
      // Filtering ONLY based on Name and Category (SubCategory ID)
      const results = products.filter(p => 
        p.name.toLowerCase().includes(lowerSearch) || 
        p.subCategory.toLowerCase().includes(lowerSearch)
      );
      setFilteredProducts(results);
    } else {
      setFilteredProducts(products);
    }
  }, [search, products]);

  return (
    <Layout>
      <Head>
        <title>Product Catalog | Athala</title>
        <meta name="description" content="Browse our extensive range of BLDC motors, fans, LED lights, and electrical components." />
      </Head>

      <div className="bg-[var(--color-bg-alt)] py-16 text-center">
        <h1 className="text-4xl font-bold text-[var(--color-primary)] mb-4">
           {search ? `Search Results for "${search}"` : "Complete Inventory"}
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {filteredProducts.length} items found. High-grade components for industrial and commercial applications.
        </p>
        {search && (
            <button onClick={() => router.push('/products')} className="mt-4 text-[var(--color-accent)] hover:underline font-medium">
                Clear Search
            </button>
        )}
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
             filteredProducts.map((p) => (
              <div key={p.id} className="h-full">
                <ProductCard product={p} />
              </div>
            ))
          ) : (
             <div className="col-span-full text-center text-gray-500">
                <p>No products match your search criteria.</p>
             </div>
          )}
        </div>
      </div>
    </Layout>
  );
}