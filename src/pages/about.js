import Layout from "../components/Layout";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const milestones = [
  { year: "2014", event: "Company Founded" },
  { year: "2015", event: "Launched First Product Line" },
  { year: "2018", event: "Expanded to EV Solutions" },
  { year: "2020", event: "Received National Recognition" },
  { year: "2023", event: "Expanding to national Markets" },
];

const awards = [
  { name: "Excellence in Innovation 2024", logo: "/images/awards/award1.png" },
  { name: "Best B2B Supplier 2023", logo: "/images/awards/award2.png" },
  { name: "Green Energy Award 2022", logo: "/images/awards/award3.png" },
  { name: "Startup of the Year 2021", logo: "/images/awards/award4.png" },
];

const team = [
  { name: "D. Pradeep Kumar Reddy", role: "Chairman & Managing Director", photo: "/images/team/chairman.jpg" },
  { name: "D. Rama Sudharsan Reddy", role: "Director of operation", photo: "/images/team/dop.jpg" },
  { name: "D. Neelima", role: "Director of Marketing", photo: "/images/team/dom.jpg" },
  { name: "D. Maheswari ", role: "Director of Finance", photo: "/images/team/dof.jpg" },
];

export default function About() {
  return (
    <Layout>
      {/* Banner */}
      <section
        className="bg-cover bg-center text-white py-32 px-6 text-center relative"
        style={{ backgroundImage: "url(/images/about-hero.jpeg)" }}
      >
        <div className="absolute inset-0 bg-black/50"></div> {/* Dark overlay for readability */}
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg max-w-3xl mx-auto">
            We provide products that help you reflect who you are, what you need, and what you
            value, so that you and your loved ones can feel right at home.
          </p>
        </div>
      </section>

      {/* Vision / Mission / Values */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-10">
        {[
          { title: "Our Vision", desc: "Spreading Happiness by Smart Application of Technology.", icon: "/icons/vision.png" },
          { title: "Our Mission", desc: "A leading brand with a global presence, focused on innovation and customer satisfaction.", icon: "/icons/mission.png" },
          { title: "Our Values", desc: "Excellence, Integrity, Collaboration, Trust, and Care — values that define who we are.", icon: "/icons/values.png" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center p-10"
          >
            <img src={item.icon} alt={item.title} className="w-20 h-20 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>{item.title}</h3>
            <p style={{ color: 'var(--color-text-secondary)' }}>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Journey Timeline */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
        <h2 className="text-4xl font-bold text-center mb-16">Our Journey</h2>
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-1" style={{ backgroundColor: 'rgba(0, 128, 128, 0.3)' }}></div>
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div key={i} className="flex items-start space-x-6 relative">
                <div className="flex-shrink-0 w-12 h-12 rounded-full text-white flex items-center justify-center font-bold z-10 text-sm" style={{ backgroundColor: 'var(--color-primary)' }}>
                  {m.year}
                </div>
                <p className="mt-3" style={{ color: 'var(--color-text)' }}>{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Carousel */}
      <section className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Awards & Recognitions</h2>
        <div className="max-w-6xl mx-auto">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {awards.map((award, i) => (
              <SwiperSlide key={i}>
                <div className="shadow-lg rounded-xl p-8 flex flex-col items-center text-center hover:shadow-2xl transition h-full" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
                  <img src={award.logo} alt={award.name} className="w-24 h-24 mb-4 object-contain" />
                  <p className="font-medium" style={{ color: 'var(--color-text)' }}>{award.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Testimonials Section - ADDED BACK */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
        <h2 className="text-4xl font-bold text-center mb-12">Customer Voices</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            "I’m impressed by their quality and support.",
            "The product changed how I feel about this category.",
            "We’ve used their products for years — it just works.",
          ].map((text, i) => (
            <blockquote
              key={i}
              className="bg-white shadow-lg rounded-xl p-8 italic hover:shadow-2xl transition"
            >
              <p className="mb-4" style={{ color: 'var(--color-text-secondary)' }}>“{text}”</p>
              <footer className="text-right" style={{ color: 'var(--color-text)' }}>— Customer Name</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Team & Board */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Leadership & Board</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {team.map((member, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-2xl transition"
            >
              <img src={member.photo} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="font-semibold text-lg" style={{ color: 'var(--color-text)' }}>{member.name}</h3>
              <p className="text-sm mt-5" style={{ color: 'var(--color-text-secondary)' }}>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}