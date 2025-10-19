import Layout from "../components/Layout";
import stores from "../data/stores.json";

export default function StoreLocator() {
  return (
    <Layout>
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Find a Store</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stores.map(store => (
            <div key={store.id} className="bg-white shadow rounded-lg p-4">
              <h2 className="text-lg font-semibold">{store.name}</h2>
              <p>{store.address}</p>
              <p className="text-gray-600">
                Location: {store.lat}, {store.lng}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
