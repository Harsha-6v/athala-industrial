import Head from "next/head";
import Link from "next/link";
import Layout from "../../components/Layout";
import categories from "../../data/categories.json"; // Changed to import from categories.json

export default function CategoriesIndex() {
  // The 'categories' variable now comes directly from our main categories data
  return (
    <Layout>
      <Head>
        <title>Product Categories | Athala</title>
        <meta
          name="description"
          content="Explore Athala products by category: EV Solutions, Fans, Lights, Power Solutions, and more."
        />
      </Head>
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h1
          className="text-3xl font-bold mb-10 text-center"
          style={{ color: "var(--color-primary)" }}
        >
          All Categories
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-4 rounded-lg shadow-lg"
              style={{ backgroundColor: "var(--color-bg-alt)" }}
            >
              <h2
                className="text-xl font-semibold text-center mb-4"
                style={{ color: "var(--color-text)" }}
              >
                {cat.name}
              </h2>
              <div className="space-y-2">
                {cat.subCategories.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/categories/${sub.id}`}
                    className="block text-center p-2 rounded-md hover:bg-gray-100/10 hover:underline"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}