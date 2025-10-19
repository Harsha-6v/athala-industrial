import Layout from "../../components/Layout";
import products from "../../data/products.json";
import Link from "next/link";

export async function getStaticPaths() {
  const paths = products.map(p => ({ params: { slug: p.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = products.find(p => p.slug === params.slug);
  return { props: { product } };
}

export default function ProductDetail({ product }) {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div>
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--color-primary)' }}>
              {product.name}
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              {product.description}
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300 transform hover:-translate-y-1"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Inquire Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}