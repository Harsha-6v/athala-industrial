import Link from "next/link";
import Layout from "../../components/Layout";
import products from "../../data/products.json";

export default function CategoriesIndex() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold mb-10 text-center" style={{ color: 'var(--color-primary)' }}>
          Product Categories
        </h1>
        <div className="space-y-4">
          {categories.map(cat => (
            <Link
              key={cat}
              href={`/categories/${cat.replace(/\s+/g, '-').toLowerCase()}`}
              className="block bg-white p-6 rounded-lg shadow hover:shadow-xl transition duration-300"
            >
              <h2 className="text-xl font-semibold capitalize" style={{ color: 'var(--color-text)' }}>
                {cat.replace("-", " ")}
              </h2>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}