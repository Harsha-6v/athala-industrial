import Layout from "../../components/Layout";
import ProductCard from "../../components/ProductCard";
import products from "../../data/products.json";
import categories from "../../data/categories.json";

export async function getStaticPaths() {
  const paths = [];
  // Generate a path for each sub-category
  categories.forEach(category => {
    category.subCategories.forEach(sub => {
      paths.push({ params: { slug: sub.id } });
    });
  });
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  // The 'slug' from the URL (e.g., 'bldc-hub-motor')
  const { slug } = params;

  // Filter products where the 'subCategory' field matches the slug
  const subCategoryProducts = products.filter(p => p.subCategory === slug);
  
  // Find the name of the sub-category to display as the title
  let subCategoryName = "";
  categories.forEach(cat => {
    const found = cat.subCategories.find(sub => sub.id === slug);
    if (found) {
      subCategoryName = found.name;
    }
  });

  return { 
    props: { 
      products: subCategoryProducts, 
      name: subCategoryName 
    } 
  };
}

export default function SubCategoryPage({ products, name }) {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold mb-10 text-center capitalize" style={{ color: 'var(--color-primary)' }}>
          {name}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.length > 0 ? (
            products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600">No products found in this category.</p>
          )}
        </div>
      </div>
    </Layout>
  );
}