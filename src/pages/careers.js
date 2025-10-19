import Layout from "../components/Layout";
import jobs from "../data/jobs.json";

export default function Careers() {
  return (
    <Layout>
      <div className="p-6 max-w-4xl mx-auto py-12">
        <h1 className="text-4xl font-bold mb-10 text-center" style={{ color: 'var(--color-primary)' }}>
            Careers at Athala
        </h1>
        <div className="space-y-6">
          {jobs.map(job => (
            <div key={job.id} className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-2xl font-semibold" style={{ color: 'var(--color-text)' }}>{job.title}</h2>
              <p className="text-gray-600 my-1">Location: {job.location}</p>
              <p className="my-4 text-gray-700">{job.description}</p>
              <a
                href={`mailto:${job.applyEmail}?subject=Application for ${job.title}`}
                className="inline-block text-white font-bold py-2 px-5 rounded-lg shadow transition duration-300"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}