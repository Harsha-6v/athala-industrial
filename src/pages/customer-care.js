import Layout from "../components/Layout";
import centers from "../data/service-centers.json";
import { useState } from "react";

export default function CustomerCare() {
  const [search, setSearch] = useState("");

  const filtered = centers.filter(center =>
    center.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Customer Care & Warranty Centers</h1>
        <input
          type="text"
          placeholder="Search by city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded p-2 mb-6"
        />

        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map(center => (
              <div key={center.id} className="bg-white shadow rounded-lg p-4">
                <h2 className="font-semibold">{center.city}</h2>
                <p>{center.address}</p>
                <p className="text-gray-600">Phone: {center.phone}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No centers found for "{search}".</p>
          )}
        </div>
      </div>
    </Layout>
  );
}
