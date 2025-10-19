import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#323232] text-gray-300">
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-primary)' }}>Athala</h3>
          <p className="text-sm">
            Supplying top-quality electrical appliances in bulk.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/products" className="hover:text-white">Products</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold text-white mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/customer-care" className="hover:text-white">Customer Care</Link></li>
            <li><Link href="/store-locator" className="hover:text-white">Store Locator</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <p className="text-sm">Email: athalaindustrialpvtltd@gmail.com</p>
          <p className="text-sm">Phone: +91 89194 86930</p>
        </div>
      </div>
      <div className="text-center text-sm text-gray-500 mt-8 border-t border-gray-700 pt-4 pb-4">
        © {new Date().getFullYear()} Athala. All rights reserved.
      </div>
    </footer>
  );
}