import Head from "next/head";
import Image from "next/image";
import Layout from "../components/Layout";
import stores from "../data/stores.json";
import { useState, useEffect } from "react";
import { IconSearch, IconMapPin, IconPhone, IconSadFace } from "../components/IconDictionary";

const StoreCard = ({ store, currentTime }) => {
  const getStatus = () => {
    if (!currentTime || !store.openTime || !store.closeTime) return null;
    return currentTime >= store.openTime && currentTime <= store.closeTime 
      ? { label: "Open Now", style: "text-emerald-600 bg-emerald-50", dot: "bg-emerald-500" }
      : { label: "Closed", style: "text-red-600 bg-red-50", dot: "bg-red-500" };
  };

  const status = getStatus();
  // Using fallback if mapLink is missing
  const mapHref = store.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.name} ${store.address} ${store.city}`)}`;

  return (
    <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-[var(--color-primary)] leading-tight mb-1">{store.name}</h3>
          {status ? (
            <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${status.style}`}>
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${status.dot}`}></span>
              {status.label}
            </span>
          ) : (
             <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                 Check timings
             </span>
          )}
        </div>
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
          <IconMapPin className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-3 text-sm text-gray-600 mb-6">
        <p className="flex items-start gap-3">
          <IconMapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="leading-snug">{store.address}, {store.city} {store.pincode && `- ${store.pincode}`}</span>
        </p>
        {store.phone && (
          <p className="flex items-center gap-3">
            <IconPhone className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <a href={`tel:${store.phone}`} className="hover:text-blue-600 transition-colors">{store.phone}</a>
          </p>
        )}
        {store.openTime && (
             <p className="flex items-center gap-3 text-xs text-gray-400 ml-8">
                <span>Hours: {store.openTime} - {store.closeTime}</span>
             </p>
        )}
      </div>
      
      <a href={mapHref} target="_blank" rel="noopener noreferrer" className="block w-full py-3 text-center rounded-lg bg-gray-100 text-gray-700 font-bold text-sm hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-300">
        Get Directions
      </a>
    </div>
  );
};

export default function StoreLocator() {
  const [search, setSearch] = useState("");
  const [currentTime, setCurrentTime] = useState(null);

  useEffect(() => {
    const now = new Date();
    const istDate = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const timeString = istDate.getHours().toString().padStart(2, '0') + ":" + istDate.getMinutes().toString().padStart(2, '0');
    setCurrentTime(timeString);
  }, []);

  const safeStores = stores || [];
  const filtered = safeStores.filter(store => 
    (store.city?.toLowerCase().includes(search.toLowerCase())) || 
    (store.name?.toLowerCase().includes(search.toLowerCase())) ||
    (store.address?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Layout>
      <Head>
        <title>Store Locator | Athala</title>
        <meta name="description" content="Find an authorized Athala dealer near you." />
      </Head>

      {/* --- HERO --- */}
      <section className="relative bg-[var(--color-primary)] text-white py-20 px-6 overflow-hidden">
        
        <Image 
          src="/images/content/map-pattern.jpg" 
          alt="Map Pattern" 
          fill 
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
            <span className="text-blue-300 font-bold tracking-widest uppercase text-xs mb-4 block">Athala Network</span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-300">Find a Dealer Near you</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-xl mx-auto">Visit our authorized partners to experience our products firsthand.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 relative z-20 -mt-8 pb-20">
        <div className="bg-white rounded-2xl shadow-xl p-2 max-w-2xl mx-auto mb-12 flex items-center border border-gray-100">
            <div className="pl-4 pr-3 text-blue-500">
                <IconSearch className="w-6 h-6" />
            </div>
            <input
                type="text"
                placeholder="Search by city, zip code, or store name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-4 rounded-xl outline-none text-gray-700 placeholder-gray-400 text-lg"
            />
            <button className="hidden sm:block bg-[var(--color-primary)] text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                Search
            </button>
        </div>

        <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 shadow-inner">
            <div className="flex justify-between items-center mb-6 px-2">
                <h2 className="text-xl font-bold text-gray-700">
                    {filtered.length} {filtered.length === 1 ? 'Location' : 'Locations'} Found
                </h2>
                <span className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Scroll for more</span>
            </div>

            <div className="max-h-[600px] overflow-y-auto pr-2 space-y-6 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.length > 0 ? (
                        filtered.map(store => (
                           <StoreCard key={store.id} store={store} currentTime={currentTime} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                <IconSadFace className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-600">No stores found</h3>
                            <p className="text-gray-400">Try searching for a different city or area.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <style jsx>{`
            .custom-scrollbar::-webkit-scrollbar { width: 6px; }
            .custom-scrollbar::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 4px; }
            .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
            .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        `}</style>
      </div>
    </Layout>
  );
}