import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchListings, CAR_MAKES, CarListing } from "@/lib/data";
import CarCard from "@/components/CarCard";
import { Search, X, SlidersHorizontal, Loader2 } from "lucide-react";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [make, setMake] = useState(searchParams.get("make") || "");
  const [price, setPrice] = useState(searchParams.get("price") || "");
  const [condition, setCondition] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [results, setResults] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setLoading(true);
    const maxPrice = price ? Number(price) : undefined;
    searchListings(query, make || undefined, maxPrice).then((data) => {
      const filtered = data.filter((c) => {
        if (condition && c.condition !== condition) return false;
        if (fuelType && c.fuel_type !== fuelType) return false;
        return true;
      });
      setResults(filtered);
      setLoading(false);
    });
  }, [query, make, price, condition, fuelType]);

  const clearAll = () => {
    setQuery(""); setMake(""); setPrice(""); setCondition(""); setFuelType("");
  };

  const hasFilters = query || make || price || condition || fuelType;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Cars</h1>

      <div className="bg-white rounded-2xl border p-4 mb-6 space-y-3">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by make, model, location..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-colors ${showFilters ? "bg-blue-50 border-blue-400 text-blue-700" : "hover:bg-gray-50"}`}>
            <SlidersHorizontal size={16} />
            Filters
            {hasFilters && <span className="w-2 h-2 rounded-full bg-blue-600" />}
          </button>
          {hasFilters && (
            <button onClick={clearAll} className="flex items-center gap-1 px-4 py-2.5 border rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors">
              <X size={16} /> Clear
            </button>
          )}
        </div>

        {showFilters && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Make</label>
              <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={make} onChange={(e) => setMake(e.target.value)}>
                <option value="">Any Make</option>
                {CAR_MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Max Price</label>
              <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={price} onChange={(e) => setPrice(e.target.value)}>
                <option value="">Any Price</option>
                <option value="10000">Under $10k</option>
                <option value="25000">Under $25k</option>
                <option value="50000">Under $50k</option>
                <option value="100000">Under $100k</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Condition</label>
              <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={condition} onChange={(e) => setCondition(e.target.value)}>
                <option value="">Any</option>
                <option value="new">New</option>
                <option value="used">Used</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Fuel Type</label>
              <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
                <option value="">Any</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{results.length} car{results.length !== 1 ? "s" : ""} found</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-2xl">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-gray-600 font-medium">No cars match your search</p>
          <button onClick={clearAll} className="mt-4 text-blue-600 hover:underline text-sm">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {results.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      )}
    </div>
  );
}