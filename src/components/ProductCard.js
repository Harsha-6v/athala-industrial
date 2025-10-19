import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div 
      className="rounded-xl shadow-lg overflow-hidden flex flex-col h-full group"
      // Applying the glassmorphism effect
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.3)', // Semi-transparent white
        backdropFilter: 'blur(10px)', // The blur effect
        border: '1px solid rgba(255, 255, 255, 0.2)' // Subtle border
      }}
    >
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" 
        />
        <div 
          className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        ></div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h2 
          className="text-xl font-semibold mb-2" 
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)' }}
        >
          {product.name}
        </h2>
        <p className="text-sm text-gray-700 flex-grow">{product.shortDesc}</p>
        <div className="mt-4">
          <Link 
            href={`/products/${product.slug}`} 
            className="inline-block text-white font-bold py-2 px-4 rounded transition duration-300 ease-in-out transform hover:-translate-y-1" 
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}