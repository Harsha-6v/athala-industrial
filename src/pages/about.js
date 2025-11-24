import Head from "next/head";
import Image from "next/image"; // FIX: Import Image
import Layout from "../components/Layout";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import aboutData from "../data/about.json";

export default function AboutPage() {
  const { milestones, team, aboutContent, testimonials } = aboutData;

  // Content Separation
  const vision = aboutContent.find(i => i.title.includes("Vision")) || aboutContent[1];
  const mission = aboutContent.find(i => i.title.includes("Mission") || i.title.includes("Purpose")) || aboutContent[0];

  return (
    <Layout>
      <Head>
        <title>About Us | Athala</title>
        <meta name="description" content="Leading the revolution in industrial electrical solutions and EV technology." />
      </Head>

      {/* 1. HERO SECTION */}
      <section className="relative h-[50vh] min-h-[450px] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50 to-white"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
                <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"></div>
                <span className="text-blue-700 font-bold uppercase tracking-widest text-sm">About Athala</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[var(--color-primary)] mb-6 leading-tight">
              Born from <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Curiosity.</span><br/>
              Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Future.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
              Powering progress since 2012. Indigenous innovation, industrial strength, and next-gen EV solutions—built to last.
            </p>
          </div>
        </div>
      </section>

      {/* OVERVIEW / WHO WE ARE */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Image Composition */}
            <div className="relative group">
                <div className="aspect-[4/3]  rounded-2xl overflow-hidden shadow-2xl relative">
                    <Image 
                        src="/images/content/about.jpg" 
                        alt="Athala Factory" 
                        fill
                        className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                    /> 
                </div>
                
                <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-xl shadow-xl border-l-4 border-blue-500 hidden md:block">
                    <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mb-1">100%</p>
                    <p className="text-sm font-bold text-gray-600 uppercase tracking-wider">Made in India</p>
                </div>
            </div>

            {/* Right: Content */}
            <div>
                <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-6">Who We Are</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Athala Electric is part of a new wave of Indian industrial giants. Started with a vision to conserve energy, we have evolved into a one-stop solution provider for lifestyle electrical solutions and commercial EV components.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    Our manufacturing capabilities, extensive distribution network, and strong R&D focus allow us to deliver products that stand the test of time.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <h4 className="font-bold text-blue-800">Innovation</h4>
                        <p className="text-sm text-gray-600 mt-1">Patented EV Technologies</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <h4 className="font-bold text-blue-800">Scale</h4>
                        <p className="text-sm text-gray-600 mt-1">Pan-India Distribution</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Vision Card */}
                <div className="group p-10 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-cyan-400"></div>
                    <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                      <div className="relative w-8 h-8">
                        {vision?.icon ? (
                          <Image src={vision.icon} alt="Vision" fill className="object-contain" />
                        ) : "👁️"}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-4">{vision?.title || "Our Vision"}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        {vision?.text}
                    </p>
                </div>

                {/* Mission Card */}
                <div className="group p-10 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-orange-500 to-yellow-400"></div>
                    <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                      <div className="relative w-8 h-8">
                        {mission?.icon ? (
                          <Image src={mission.icon} alt="Mission" fill className="object-contain" />
                        ) : "🚀"}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-4">{mission?.title || "Our Mission"}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        {mission?.text}
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* THE JOURNEY */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-[var(--color-primary)]">Our Journey</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-blue-100 ml-4 md:ml-1/2 space-y-16">
            {milestones.map((m, index) => (
                <div key={index} className={`relative pl-8 md:pl-0 flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 border-4 border-white shadow-md z-10"></div>
                    <div className={`w-full md:w-[45%] mb-2 md:mb-0 ${index % 2 === 0 ? 'md:text-left md:pl-12' : 'md:text-right md:pr-12'}`}>
                        <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-600 to-white block mb-2 leading-none select-none">{m.year}</span>
                        <h3 className="text-xl font-bold text-[var(--color-primary)]">{m.event}</h3>
                        <p className="text-gray-600 text-sm mt-2 leading-relaxed">{m.description}</p>
                    </div>
                    <div className="hidden md:block w-[45%]"></div>
                </div>
            ))}
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-3 block">Our Team</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)]">The Minds Behind Athala</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {team.map((member, i) => (
                    <div key={i} className="group relative h-[420px] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500">
                        <div className="absolute inset-0 bg-gray-300">
                            <div className="flex items-center justify-center h-full text-gray-400">
                                <svg className="w-16 h-16 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                            </div>
                            {member.photo && (
                              <Image 
                                  src={member.photo} 
                                  alt={member.name} 
                                  fill
                                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                            )}
                        </div>
                        
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"></div>

                        <div className="absolute bottom-0 left-0 w-full p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <div className="w-12 h-1 bg-[var(--color-accent)] mb-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <h3 className="text-xl font-bold text-white mb-1 leading-tight">{member.name}</h3>
                            <p className="text-xs text-blue-200 font-bold uppercase tracking-widest">{member.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CUSTOMER VOICES */}
      <section className="py-24 bg-gray-50 border-t border-gray-200 relative">
         <div className="max-w-6xl mx-auto px-6 text-center">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-16">Trusted by Partners</h2>
            
            <Swiper
               modules={[Navigation, Pagination, Autoplay]}
               pagination={{ clickable: true }}
               autoplay={{ delay: 5000 }}
               spaceBetween={30}
               slidesPerView={1}
               breakpoints={{ 768: { slidesPerView: 2 } }}
               className="pb-16"
            >
              {testimonials.map((item, i) => (
                <SwiperSlide key={i} className="h-auto">
                  <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col text-left hover:shadow-md transition-shadow relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                    <div className="text-4xl text-blue-200 font-serif mb-4">“</div>
                    <p className="text-lg text-gray-600 italic leading-relaxed mb-8 flex-grow">
                      {item.text}
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white font-bold">
                            {item.author.charAt(0)}
                        </div>
                        <div>
                            <p className="font-bold text-[var(--color-primary)]">{item.author}</p>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">Verified Client</p>
                        </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
         </div>
      </section>
    </Layout>
  );
}