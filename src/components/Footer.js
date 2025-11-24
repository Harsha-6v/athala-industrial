import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand Identity */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
               <span className="text-2xl font-bold tracking-wider text-white">ATHALA</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Engineered for reliability. We provide top-tier industrial electrical solutions and EV components that power the future.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex gap-4">
              {[
                {
                  name: "Twitter",
                  href: "https://x.com/_ATHALA_?s=20",
                  path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                },
                {
                  name: "Youtube",
                  href: "https://youtube.com/@ATHALAINDUSTRIAL",
                  path: "M23.499 6.203a2.998 2.998 0 0 0-2.113-2.12C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.386.583A2.998 2.998 0 0 0 .501 6.203C0 8.09 0 12 0 12s0 3.91.501 5.797a2.998 2.998 0 0 0 2.113 2.12C4.495 20.5 12 20.5 12 20.5s7.505 0 9.386-.583a2.998 2.998 0 0 0 2.113-2.12C24 15.91 24 12 24 12s0-3.91-.501-5.797zM9.75 15.568V8.432L15.818 12 9.75 15.568z"  
                },
                {
                  name: "Facebook",
                  href: "https://facebook.com/profile.php?id=61584091412391", 
                  path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                },
                {
                  name: "Instagram",
                  href: "https://instagram.com/athala.in",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
                  <span className="sr-only">{social.name}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Company</h4>
            <ul className="space-y-3 text-sm font-medium text-gray-300">
              <li><Link href="/about" className="hover:text-[var(--color-accent)] transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-[var(--color-accent)] transition-colors">Careers</Link></li>
              <li><Link href="/certificates" className="hover:text-[var(--color-accent)] transition-colors">Certifications</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--color-accent)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Resources</h4>
            <ul className="space-y-3 text-sm font-medium text-gray-300">
              <li><Link href="/products" className="hover:text-[var(--color-accent)] transition-colors">Product Catalog</Link></li>
              <li><Link href="/store-locator" className="hover:text-[var(--color-accent)] transition-colors">Find a Store</Link></li>
              <li><Link href="/customer-care" className="hover:text-[var(--color-accent)] transition-colors">Service Centers</Link></li>
              <li><Link href="/contact?mode=service" className="hover:text-[var(--color-accent)] transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact (Clean List) */}
          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <svg className="w-12 h-8 text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="4" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1118 0z" />
                </svg>
                <span> PLOT NO: 198, PRAJAY HARBOUR CITY, RAVADA, LANKELAPALEM,OPP. SIMHADRI NTPC POWER PLANT-531020, INDIA
                </span>
              </li>

              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16v16H4z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                <a href="mailto:athalaindustrialpvtltd@gmail.com" className="hover:text-white">
                  athalaindustrialpvtltd@gmail.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92V21a2 2 0 01-2.18 2A19.79 19.79 0 013 5.18 2 2 0 015 3h4.09a2 2 0 012 1.72 12.77 12.77 0 00.57 2.57 2 2 0 01-.45 2.11L9.91 11a16 16 0 006.18 6.18l1.6-1.3a2 2 0 012.11-.45 12.77 12.77 0 002.57.57A2 2 0 0122 16.92z"/>
                </svg>
                <a href="tel:+918919486930" className="hover:text-white">
                  +91 89194 86930
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Athala Industrial Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">© 7DS.STARK</a>
          </div>
        </div>
      </div>
    </footer>
  );
}