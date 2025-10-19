import Layout from "../../components/Layout";
import ProductCard from "../../components/ProductCard";
import products from "../../data/products.json";

export default function ProductsPage() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold mb-10 text-center" style={{ color: 'var(--color-primary)' }}>
          Our Products
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </Layout>
  );
}