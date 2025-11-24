import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[var(--color-bg)]">
      {/* Navbar */}
      <Navbar />

      <main className="flex-1 pt-24">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}