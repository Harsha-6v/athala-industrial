import Head from "next/head";
import Image from "next/image";
import Layout from "../../components/Layout";
import * as Icons from "../../components/IconDictionary";
import Link from "next/link";
import productsData from "../../data/products.json";

// Icon mapping helper (Keep your existing mapping here)
const iconMap = {
  ruler: Icons.IconRuler,
  power: Icons.IconPower,
  wind: Icons.IconWind,
  speed: Icons.IconSpeed,
  box: Icons.IconBox,
  remote: Icons.IconRemote,
  battery: Icons.IconBattery,
  voltage: Icons.IconVoltage,
  sun: Icons.IconSun,
  plug: Icons.IconPlug,
  tape: Icons.IconTape,
  shield: Icons.IconShield,
  anchor: Icons.IconAnchor,
  flame: Icons.IconFlame,
  network: Icons.IconNetwork,
  clock: Icons.IconClock,
  torque: Icons.IconTorque,
  layers: Icons.IconLayers,
  percent: Icons.IconPercent,
  "wave-sine": Icons.IconWaveSine,
  "arrows-up-down": Icons.IconArrowsUpDown,
  "volume-x": Icons.IconVolumeX,
  wifi: Icons.IconWifi,
  monitor: Icons.IconMonitor,
  refresh: Icons.IconRefresh,
  default: Icons.IconDefault,
};

const getIcon = (name) => {
  const IconComponent = iconMap[name] || Icons.IconDefault;
  return <IconComponent className="w-6 h-6 text-[var(--color-accent)]" />;
};

export async function getStaticPaths() {
  const paths = productsData.map((p) => ({ params: { slug: p.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = productsData.find((p) => p.slug === params.slug);
  return { props: { product } };
}

export default function ProductDetail({ product }) {
  // --- SEO STRUCTURED DATA ---
  const schemaData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": `https://athala.in${product.image}`, 
    "description": product.shortDesc,
    "brand": {
      "@type": "Brand",
      "name": "Athala"
    },
    "category": product.subCategory,
    "offers": {
        "@type": "Offer",
        "url": `https://athala.in/products/${product.slug}`,
        "availability": "https://schema.org/InStock",
        "priceCurrency": "INR"
    }
  };

  return (
    <Layout>
      <Head>
        <title>{`${product.name} | Athala Industrial`}</title>
        <meta name="description" content={product.shortDesc} />
        
        {/* INJECT JSON-LD SCRIPT HERE */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-[var(--color-primary)]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-[var(--color-primary)]">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--color-primary)] font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Product Image */}
          <div className="bg-gray-50 rounded-3xl p-8 flex items-center justify-center border border-gray-100 sticky top-24 h-fit">
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              className="w-full max-w-md object-contain mix-blend-multiply"
              priority
            />
          </div>

          {/* Right: Details */}
          <div>
            <span className="text-[var(--color-accent)] font-bold tracking-wider uppercase text-sm mb-2 block">
              Industrial Grade
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[var(--color-primary)]">
              {product.name}
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="flex gap-4 mb-12">
              <Link
                href="/contact?mode=bulk" 
                className="flex-1 bg-[var(--color-primary)] text-white text-center py-4 rounded-xl font-bold hover:bg-[var(--color-primary-light)] transition-all shadow-lg hover:shadow-xl"
              >
                Request Bulk Quote
              </Link>
              <Link
                href="/contact?mode=custom" 
                className="flex-1 border border-gray-300 text-[var(--color-primary)] text-center py-4 rounded-xl font-bold hover:bg-gray-50 transition-all"
              >
                Custom Requirement
              </Link>
            </div>

            {product.specifications && (
              <div>
                <h3 className="text-2xl font-bold mb-6 border-b border-gray-200 pb-2">
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.specifications.map((spec, idx) => (
                    <div key={idx} className="flex items-center p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
                      <div className="p-3 bg-blue-50 rounded-lg mr-4">
                        {getIcon(spec.icon)}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">{spec.label}</p>
                        <p className="text-base font-bold text-[var(--color-primary)]">{spec.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}