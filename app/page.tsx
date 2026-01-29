// app/page.tsx
'use client';

import { useState } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);

    try {
      const res = await fetch(`/api/search?q=${query}`);
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-600">InkFinder</h1>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8">
          <input
            type="text"
            placeholder="Enter Printer Model (e.g., HP DeskJet 2755)"
            className="flex-1 p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            type="submit" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </form>

        {/* Loading State */}
        {loading && <p className="text-center text-gray-500">Searching...</p>}

        {/* Results Display */}
        {results && (
          <div className="space-y-6">
            {/* Printer Info */}
            {results.printer && (
              <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
                <h2 className="text-2xl font-bold mb-2">{results.printer.brand} {results.printer.model_name}</h2>
                <p className="text-gray-600">Compatible Inks:</p>
              </div>
            )}

            {/* Cartridge List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.compatibleCartridges.map((cartridge: any) => (
                <div key={cartridge.id} className="bg-white p-4 rounded-lg shadow hover:shadow-md transition">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">{cartridge.brand} {cartridge.sku}</h3>
                      <p className="text-sm text-gray-500">{cartridge.color} • {cartridge.page_yield} Pages</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">${cartridge.price}</p>
                      <a href="#" className="text-sm text-blue-500 hover:underline">Buy Now</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
