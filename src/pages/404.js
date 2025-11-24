import Link from "next/link";
import Layout from "../components/Layout";
import { IconSadFace } from "../components/IconDictionary";

export default function Custom404() {
  return (
    <Layout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-gray-50">
        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-500">
          <IconSadFace className="w-12 h-12" />
        </div>
        <h1 className="text-6xl font-black text-[var(--color-primary)] mb-2">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Page Not Found</h2>
        <p className="text-gray-500 max-w-md mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div className="flex gap-4">
            <Link 
              href="/"
              className="px-6 py-3 rounded-xl bg-[var(--color-primary)] text-white font-bold hover:bg-slate-800 transition-all"
            >
              Go Home
            </Link>
            <Link 
              href="/products"
              className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-bold hover:bg-white transition-all"
            >
              Browse Products
            </Link>
        </div>
      </div>
    </Layout>
  );
}