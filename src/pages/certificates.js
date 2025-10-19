import Layout from "../components/Layout";
import certificates from "../data/certificates.json";

export default function Certificates() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">Our Certificates</h1>
            <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
                A testament to our commitment to quality and compliance.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {certificates.map(cert => (
            <div 
              key={cert.id} 
              className="rounded-lg shadow-lg p-6 text-center flex flex-col justify-between" 
              style={{ backgroundColor: 'var(--color-bg-alt)' }}
            >
              <div className="flex-grow">
                <img
                  src={cert.preview}
                  alt={cert.title}
                  className="w-full h-48 object-contain mb-6 rounded-md bg-white"
                />
                <h2 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>{cert.title}</h2>
              </div>
              <div className="mt-6">
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-white font-bold py-2 px-5 rounded transition duration-300"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                >
                  Download PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}