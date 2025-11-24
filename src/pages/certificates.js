import Head from "next/head";
import Image from "next/image"; 
import Layout from "../components/Layout";
import certificates from "../data/certificates.json";

export default function Certificates() {
  return (
    <Layout>
      <Head>
        <title>Certifications & Compliance | Athala</title>
        <meta
          name="description"
          content="Athala is ISO 9001:2015 certified. View our compliance documents and quality standards."
        />
      </Head>

      {/* --- HERO SECTION --- */}
      <section className="relative bg-[var(--color-primary)] text-white py-24 px-6 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dot-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" className="text-white" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dot-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/50 border border-emerald-500/50 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            ISO 9001:2015 Certified
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">
              Quality You Can Trust
            </span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            At Athala, we {"don't"} just meet standards; we set them. Our products undergo rigorous testing to ensure global compliance and safety.
          </p>
        </div>
      </section>

      {/* --- CERTIFICATES GRID --- */}
      <div className="bg-slate-50 py-20 px-6 min-h-[60vh]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert) => (
              <div key={cert.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-2xl hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                
                {/* Document Preview Section */}
                <div className="h-64 bg-slate-100 relative overflow-hidden p-8 flex items-center justify-center border-b border-slate-100">
                  <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-400 to-transparent"></div>

                  <div className="relative z-10 shadow-lg bg-white w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500 border border-slate-200">
                    {cert.preview ? (
                      <div className="relative w-full h-full">
                        <Image
                          src={cert.preview}
                          alt={cert.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="text-center">
                        <svg className="w-16 h-16 mx-auto text-slate-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Document Preview</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                      <a href={cert.pdf} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg">
                        View Document
                      </a>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded">Compliance</span>
                    <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight group-hover:text-blue-700 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">
                    Validated for international safety and performance standards.
                  </p>

                  <a href={cert.pdf} download className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 border-t border-slate-200 pt-12 text-center">
            <p className="text-slate-500 mb-6">Our commitment to excellence is backed by rigorous auditing.</p>
            <div className="flex justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="text-2xl font-black text-slate-300">ISO</div>
              <div className="text-2xl font-black text-slate-300">RoHS</div>
              <div className="text-2xl font-black text-slate-300">GMP</div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}