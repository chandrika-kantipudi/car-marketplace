import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getListingsByCategory, CarListing, CAR_CATEGORIES } from "@/lib/data";
import CarCard from "@/components/CarCard";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [listings, setListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      getListingsByCategory(category).then((data) => {
        setListings(data);
        setLoading(false);
      });
    }
  }, [category]);

  const catName = category ? category.charAt(0).toUpperCase() + category.slice(1) : "";
  const catInfo = CAR_CATEGORIES.find((c) => c.name.toLowerCase() === category?.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6">
        <ArrowLeft size={16} /> Back
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <span className="text-4xl">{catInfo?.icon || "🚗"}</span>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{catName} Cars</h1>
          <p className="text-gray-500 text-sm">{listings.length} listing{listings.length !== 1 ? "s" : ""} available</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-2xl">
          <p className="text-4xl mb-3">{catInfo?.icon || "🚗"}</p>
          <p className="text-gray-600 font-medium">No {catName} listings yet</p>
          <Link to="/add-listing" className="mt-4 inline-block text-blue-600 hover:underline text-sm">Be the first to post one →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {listings.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      )}
    </div>
  );
}