import Head from "next/head";
import Layout from "../components/Layout";
import centers from "../data/service-centers.json";
import { useState } from "react";
import Link from "next/link"; 
import { IconSearch, IconPhone, IconMapPin, IconTicket, IconSadFace } from "../components/IconDictionary";

export default function CustomerCare() {
  const [search, setSearch] = useState("");

  const filtered = centers.filter(center =>
    center.city.toLowerCase().includes(search.toLowerCase()) || 
    (center.name && center.name.toLowerCase().includes(search.toLowerCase())) ||
    (center.pincode && center.pincode.toString().includes(search)) 
  );

  return (
    <Layout>
      <Head>
        <title>Customer Support | Athala</title>
        <meta name="description" content="Athala Support Center - We are here to help." />
      </Head>

      {/* --- HERO SECTION: "Help Center" Style --- */}
      <section className="relative bg-slate-900 text-white py-28 px-6 overflow-hidden">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 border border-blue-700/50 text-blue-300 text-xs font-bold uppercase tracking-widest mb-6">
                <IconTicket className="w-4 h-4" /> Support Hub
            </div>
            
            <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-300">How can we help you?</span>
            </h1>
            <p className="text-lg text-slate-300 mb-10">
                Search for warranty centers, repair partners, or technical support near you.
            </p>

            {/* --- CENTRAL SEARCH BAR --- */}
            <div className="relative max-w-xl mx-auto">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
                    <IconSearch className="w-6 h-6" />
                </div>
                <input
                    type="text"
                    placeholder="Enter city, center name, or pincode..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-14 pr-4 py-5 rounded-2xl bg-white text-slate-900 placeholder-slate-400 focus:ring-4 focus:ring-blue-500/30 outline-none text-lg shadow-2xl transition-all"
                />
            </div>
        </div>
      </section>

      {/* --- RESULTS SECTION --- */}
      <div className="bg-slate-50 min-h-[60vh] py-20 px-6">
        <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-slate-800">Authorized Service Centers</h2>
                <span className="text-sm text-slate-500 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-sm">
                    Showing {filtered.length} results
                </span>
            </div>

            {/* --- GRID LAYOUT --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.length > 0 ? (
                    filtered.map(center => (
                        <div key={center.id} className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col relative">
                            {/* Top Accent */}
                            <div className="absolute top-0 left-6 right-6 h-1 bg-slate-100 group-hover:bg-blue-500 transition-colors rounded-b-lg"></div>

                            <div className="mb-6 mt-2">
                                <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                                    {center.name ? center.name : center.city}
                                </h3>
                                {center.city && (
                                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mt-1">
                                        {center.city}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-4 mb-8 flex-grow">
                                <div className="flex items-start gap-3 text-sm text-slate-600">
                                    <IconMapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{center.address} {center.pincode && `- ${center.pincode}`}</span>
                                </div>
                            </div>

                            {/* Contact Button */}
                            <a 
                                href={`tel:${center.phone}`} 
                                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-100 text-slate-700 font-bold hover:border-blue-500 hover:text-blue-600 transition-all group-hover:bg-blue-50"
                            >
                                <IconPhone className="w-5 h-5" />
                                <span>{center.phone}</span>
                            </a>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                            <IconSadFace className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-600 mb-2">No centers found</h3>
                        <p className="text-slate-400">
                            {`We couldn't find any service centers for "${search}".`}<br/>
                            Try searching for a nearby city or different pincode.
                        </p>
                    </div>
                )}
            </div>

            {/* Help Footer */}
            <div className="mt-16 text-center border-t border-slate-200 pt-10">
                <p className="text-slate-500">
                    {"Can't"} find what {"you're"} looking for?{" "}
                    <Link href="/contact?mode=service" className="text-blue-600 font-bold hover:underline">
                        Contact our HQ directly
                    </Link>
                </p>
            </div>
        </div>
      </div>
    </Layout>
  );
}