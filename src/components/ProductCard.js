import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
  // Extract a key spec to show on the card (e.g., first spec available)
  const mainSpec = product.specifications?.[0];

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 flex flex-col h-full relative">
      
      {/* Image Area */}
      <div className="relative h-56 w-full bg-gray-50 p-6 group-hover:bg-gray-100 transition-colors">
        <Link href={`/products/${product.slug}`}>
          <div className="relative h-full w-full">
             <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
             />
          </div>
        </Link>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-2">
            <span className="text-xs font-bold tracking-wider text-[var(--color-accent)] uppercase bg-blue-50 px-2 py-1 rounded-md">
                {product.subCategory.replace(/-/g, ' ')}
            </span>
        </div>
        
        <h3 className="text-lg font-bold text-[var(--color-primary)] mb-2 leading-snug group-hover:text-[var(--color-accent)] transition-colors">
          <Link href={`/products/${product.slug}`}>
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-4 flex-grow">
          {product.shortDesc}
        </p>

        {/* Quick Spec & Action */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            {mainSpec && (
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">{mainSpec.label}</span>
                    <span className="text-sm font-bold text-gray-700">{mainSpec.value}</span>
                </div>
            )}
            <Link 
              href={`/products/${product.slug}`}
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
        </div>
      </div>
    </div>
  );
}