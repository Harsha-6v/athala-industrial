import Link from "next/link";
import { useState, useRef } from "react";
import categories from "../data/categories.json";

export default function Navbar() {
  const [isCategoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [isMoreMenuOpen, setMoreMenuОpen] = useState(false);

  const categoryCloseTimer = useRef(null);
  const moreCloseTimer = useRef(null);

  const handleMenuEnter = (menuSetter, timerRef) => {
    clearTimeout(timerRef.current);
    menuSetter(true);
  };

  const handleMenuLeave = (menuSetter, timerRef) => {
    timerRef.current = setTimeout(() => {
      menuSetter(false);
    }, 200);
  };

  return (
    <nav className="bg-[#323232] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
              Athala
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/about" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700">About Us</Link>

              {/* --- Categories Dropdown with FIXED position --- */}
              <div
                onMouseEnter={() => handleMenuEnter(setCategoryMenuOpen, categoryCloseTimer)}
                onMouseLeave={() => handleMenuLeave(setCategoryMenuOpen, categoryCloseTimer)}
              >
                <button className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 focus:outline-none">
                  Shop by Category
                </button>
                {isCategoryMenuOpen && (
                  <div 
                    className="fixed left-0 right-0 top-16 shadow-lg" // Changed to fixed, positioned from top
                    style={{ backgroundColor: 'var(--color-bg-alt)' }}
                  >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                      <div className="grid grid-cols-5 gap-4">
                        {categories.map((cat) => (
                          <div key={cat.id} className="space-y-2">
                            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--color-primary)' }}>{cat.name}</h3>
                            {cat.subCategories.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/categories/${sub.id}`}
                                className="block text-sm hover:underline"
                                style={{ color: 'var(--color-text)' }}
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/contact" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700">Contact</Link>
              <Link href="/certificates" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700">Certificates</Link>

              {/* More Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMenuEnter(setMoreMenuОpen, moreCloseTimer)}
                onMouseLeave={() => handleMenuLeave(setMoreMenuОpen, moreCloseTimer)}
              >
                <button className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700 focus:outline-none">
                  More
                </button>
                {isMoreMenuOpen && (
                  <div 
                    className="absolute left-0 mt-2 w-48 rounded-md shadow-lg py-1"
                    style={{ backgroundColor: 'var(--color-bg-alt)' }}
                  >
                    <Link href="/careers" className="block px-4 py-2 text-sm hover:bg-gray-100/10" style={{ color: 'var(--color-text)' }}>Careers</Link>
                    <Link href="/customer-care" className="block px-4 py-2 text-sm hover:bg-gray-100/10" style={{ color: 'var(--color-text)' }}>Customer Care</Link>
                    <Link href="/store-locator" className="block px-4 py-2 text-sm hover:bg-gray-100/10" style={{ color: 'var(--color-text)' }}>Store Locator</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}