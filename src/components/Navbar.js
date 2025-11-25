import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import categories from "../data/categories.json";
import { useRouter } from "next/router";
import { IconSearch } from "./IconDictionary";

export default function Navbar() {
  // Using a single state for dropdowns prevents multiple from being open at once
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const router = useRouter();
  const closeTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenus = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      closeMenus();
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Hybrid Handler: Supports both Hover and Click
  const handleDropdownEnter = (name) => {
    clearTimeout(closeTimer.current);
    setActiveDropdown(name);
  };

  const handleDropdownLeave = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const handleDropdownClick = (name) => {
    // If clicking, toggle it. If it matches current, close it.
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-2"
          : "bg-white py-4 border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* 1. Logo */}
          <Link href="/" onClick={closeMenus} className="flex-shrink-0">
            <Image
              src="/images/content/logo.png"
              alt="Athala Logo"
              width={200}
              height={80}
              className="h-16 w-auto object-contain"
              priority
            />
          </Link>

          {/* 2. Global Search Bar (Moved to Left / Center) */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md ml-8 mr-auto relative"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-4 pr-10 py-2.5 rounded-full bg-gray-50 border border-gray-200 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[var(--color-accent)] p-1 rounded-full hover:bg-blue-50 transition-colors"
                aria-label="Search"
              >
                <IconSearch className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* 3. Desktop Menu Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`text-sm font-medium hover:text-[var(--color-accent)] ${
                router.pathname === "/"
                  ? "text-[var(--color-accent)]"
                  : "text-gray-600"
              }`}
            >
              Home
            </Link>

            {/* Products Dropdown (Hybrid: Hover + Click) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleDropdownEnter("products")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                onClick={() => handleDropdownClick("products")}
                className="text-sm font-medium text-gray-600 hover:text-[var(--color-accent)] flex items-center gap-2 px-2 py-4 leading-none focus:outline-none"
                aria-expanded={activeDropdown === "products"}
              >
                Products
                <svg
                  className={`w-4 h-4 transition-transform ${
                    activeDropdown === "products" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {activeDropdown === "products" && (
                <div
                  className={`fixed left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] bg-white rounded-xl shadow-2xl border border-gray-100 p-8 grid grid-cols-3 gap-8 z-50 transition-all duration-300 ${
                    scrolled ? "top-[72px]" : "top-[88px]"
                  }`}
                >
                  {categories.map((cat) => (
                    <div key={cat.id}>
                      <div className="flex items-center gap-2 mb-3 border-b border-gray-100 pb-2">
                        <h3 className="font-bold text-[var(--color-primary)]">
                          {cat.name}
                        </h3>
                      </div>
                      <ul className="space-y-2">
                        {cat.subCategories.map((sub) => (
                          <li key={sub.id}>
                            <Link
                              href={`/categories/${sub.id}`}
                              onClick={closeMenus}
                              className="text-sm text-gray-500 hover:text-[var(--color-accent)] hover:translate-x-1 transition-all block"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`text-sm font-medium hover:text-[var(--color-accent)] ${
                router.pathname === "/about"
                  ? "text-[var(--color-accent)]"
                  : "text-gray-600"
              }`}
            >
              About
            </Link>

            <Link
              href="/certificates"
              className={`text-sm font-medium hover:text-[var(--color-accent)] ${
                router.pathname === "/certificates"
                  ? "text-[var(--color-accent)]"
                  : "text-gray-600"
              }`}
            >
              Certificates
            </Link>

            {/* More Dropdown (Hybrid) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleDropdownEnter("more")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                onClick={() => handleDropdownClick("more")}
                className="text-sm font-medium text-gray-600 hover:text-[var(--color-accent)] flex items-center gap-2 px-2 py-4 leading-none focus:outline-none"
                aria-expanded={activeDropdown === "more"}
              >
                More
                <svg
                  className={`w-4 h-4 transition-transform ${
                    activeDropdown === "more" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {activeDropdown === "more" && (
                <div className="absolute top-full right-0 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  <Link
                    href="/careers"
                    onClick={closeMenus}
                    className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[var(--color-accent)]"
                  >
                    Careers
                  </Link>
                  <Link
                    href="/store-locator"
                    onClick={closeMenus}
                    className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[var(--color-accent)]"
                  >
                    Store Locator
                  </Link>
                  <Link
                    href="/customer-care"
                    onClick={closeMenus}
                    className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[var(--color-accent)]"
                  >
                    Customer Care
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/contact?mode=service"
              className="px-6 py-2.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-accent)] transition-colors shadow-lg shadow-blue-900/20 whitespace-nowrap"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          className={`md:hidden fixed inset-0 top-[72px] bg-white z-40 overflow-y-auto pb-20 px-6 py-4`}
        >
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex items-center bg-gray-50 rounded-lg px-4 py-3 border border-gray-200">
              <input
                type="text"
                placeholder="Search products..."
                className="bg-transparent w-full outline-none text-gray-700 placeholder-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">
                <IconSearch className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </form>
          {/* ... (Rest of mobile menu links same as previous) ... */}
          <div className="space-y-4">
            {categories.map((cat) => (
              <div key={cat.id}>
                <h3 className="font-bold text-[var(--color-primary)] mb-2">
                  {cat.name}
                </h3>
                <div className="pl-4 space-y-2 border-l-2 border-gray-100">
                  {cat.subCategories.map((sub) => (
                    <Link
                      key={sub.id}
                      href={`/categories/${sub.id}`}
                      onClick={closeMenus}
                      className="block text-sm text-gray-600 py-1"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-4 space-y-3">
              <Link
                href="/about"
                onClick={closeMenus}
                className="block py-2 text-sm text-gray-600"
              >
                About Us
              </Link>
              <Link
                href="/certificates"
                onClick={closeMenus}
                className="block py-2 text-sm text-gray-600"
              >
                Certificates
              </Link>
              <Link
                href="/careers"
                onClick={closeMenus}
                className="block py-2 text-sm text-gray-600"
              >
                Careers
              </Link>
              <Link
                href="/store-locator"
                onClick={closeMenus}
                className="block py-2 text-sm text-gray-600"
              >
                Store Locator
              </Link>
              <Link
                href="/contact?mode=service"
                onClick={closeMenus}
                className="block w-full text-center py-3 rounded-lg bg-[var(--color-primary)] text-white font-bold mt-4"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}