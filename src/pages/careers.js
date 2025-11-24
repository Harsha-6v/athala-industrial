import Head from "next/head";
import Image from "next/image";
import Layout from "../components/Layout";
import jobs from "../data/jobs.json";
import { IconMapPin, IconBriefcase, IconArrowRight, IconSadFace } from "../components/IconDictionary";

const JobCard = ({ job }) => (
  <div className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    <div className="mb-6">
        <h2 className="text-xl font-bold text-[var(--color-primary)] group-hover:text-blue-700 transition-colors line-clamp-1" title={job.title}>
            {job.title}
        </h2>
        <div className="flex flex-wrap gap-3 mt-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-50 text-xs font-medium text-gray-600 border border-gray-100">
                <IconMapPin className="w-3.5 h-3.5 text-gray-400" />
                {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-xs font-medium text-blue-600 border border-blue-100">
                <IconBriefcase className="w-3.5 h-3.5 text-blue-400" />
                Full Time
            </span>
        </div>
    </div>
    <p className="text-gray-600 text-sm leading-relaxed mb-8 flex-grow line-clamp-3">
        {job.description}
    </p>
    <a
      href={`mailto:${job.applyEmail}?subject=Application for ${job.title}`}
      className="mt-auto w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-blue-600 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/20"
    >
      Apply Now
      <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </a>
  </div>
);

export default function Careers() {
  return (
    <Layout>
      <Head>
        <title>Careers | Athala Industrial</title>
        <meta name="description" content="Join the team that is powering the future of Indian industry." />
      </Head>

      {/* --- HERO SECTION --- */}
      <section className="relative bg-[var(--color-primary)] text-white py-24 px-6 overflow-hidden">
        <Image 
          src="/images/content/hire.jpg" 
          alt="Careers Background" 
          fill
          className="object-cover opacity-40"
          priority
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-primary)]/50 to-[var(--color-primary)]"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-blue-300 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                Work With Us
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-300">Engineer the Future</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
                We are building {"India's"} next generation of EV technology and industrial power systems. Join a team of innovators, not just employees.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-medium text-gray-400">
                <a href="mailto:athala.careers@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    athala.careers@gmail.com
                </a>
                <span className="hidden sm:block text-gray-600">|</span>
                <a href="tel:+918919486930" className="flex items-center gap-2 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    +91 89194 86930
                </a>
            </div>
        </div>
      </section>

      {/* --- OPENINGS GRID --- */}
      <div className="bg-gray-50 min-h-[60vh] py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-10 pb-4 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-slate-800">Current Openings</h2>
                <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">
                    {jobs.length} {jobs.length === 1 ? 'Position' : 'Positions'} Available
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobs.length > 0 ? (
                jobs.map(job => (
                    <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="col-span-full text-center py-24 bg-white rounded-2xl border border-dashed border-gray-300">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <IconSadFace className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-600 mb-2">No open positions</h3>
                    <p className="text-gray-400 max-w-md mx-auto">
                        We {"don't"} have any vacancies right now, but we are always looking for talent. 
                        <br />Email us at <span className="text-blue-500 font-medium">athala.careers@gmail.com</span>
                    </p>
                </div>
              )}
            </div>
        </div>
      </div>
    </Layout>
  );
}