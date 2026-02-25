import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CAR_MAKES } from "@/lib/data";
import car from "../assets/car.png";

const heroImages = [
  car,
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&q=90",
  "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1600&q=90",
  "https://images.unsplash.com/photo-1606216794075-9f751e92a823?w=1600&q=90",
];

export default function Hero() {
  const [query, setQuery] = useState("");
  const [make, setMake] = useState("");
  const [price, setPrice] = useState("");
  const [imgIndex, setImgIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (make) params.set("make", make);
    if (price) params.set("price", price);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[92vh] bg-linear-to-br from-slate-50 to-blue-50 overflow-hidden flex flex-col justify-center items-center text-center px-4 py-20">
      {/* Background gradient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5 text-sm text-blue-700 font-medium mb-6">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          1,200+ Cars Available
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-blue-800 bg-clip-text text-transparent mb-5 leading-tight">
          Find Your<br />Dream Car
        </h1>
        <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-xl mx-auto">
          Browse thousands of new and used cars. Buy, sell, and connect with sellers instantly.
        </p>

        {/* Search Box */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white/60 p-2 flex flex-col sm:flex-row gap-2 w-full max-w-3xl mx-auto mb-16">
          {/* Text search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search make, model..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full pl-10 pr-8 py-3 bg-transparent border-none outline-none text-sm placeholder-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Make filter */}
          <Select value={make} onValueChange={setMake}>
            <SelectTrigger className="w-full sm:w-36 border-none bg-gray-50 rounded-xl text-sm">
              <SelectValue placeholder="Any Make" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Make</SelectItem>
              {CAR_MAKES.map((m) => (
                <SelectItem key={m} value={m.toLowerCase()}>{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Price filter */}
          <Select value={price} onValueChange={setPrice}>
            <SelectTrigger className="w-full sm:w-36 border-none bg-gray-50 rounded-xl text-sm">
              <SelectValue placeholder="Max Price" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="25000">Under $25k</SelectItem>
              <SelectItem value="50000">Under $50k</SelectItem>
              <SelectItem value="100000">Under $100k</SelectItem>
              <SelectItem value="999999">Any Price</SelectItem>
            </SelectContent>
          </Select>

          <Button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-3 font-semibold"
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>

        {/* Rotating Car Image */}
        <div className="relative w-full max-w-3xl mx-auto">
          <img
            key={imgIndex}
            src={heroImages[imgIndex]}
            alt="Car"
            className="w-full h-64 md:h-80 object-cover rounded-3xl shadow-2xl animate-fade-in"
          />
          {/* Dot indicators */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === imgIndex ? "bg-blue-600 w-6" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
