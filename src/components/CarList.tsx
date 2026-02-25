import { useEffect, useState } from "react";
import { getListings, getListingsByCategory, CarListing } from "@/lib/data";
import CarCard from "./CarCard";
import { Loader2 } from "lucide-react";

interface CarListProps {
  title?: string;
  limit?: number;
  listings?: CarListing[];
  category?: string;
}

export default function CarList({ title = "Latest Listings", limit, listings: propListings, category }: CarListProps) {
  const [listings, setListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (propListings) {
      setListings(limit ? propListings.slice(0, limit) : propListings);
      setLoading(false);
      return;
    }
    const fetch = async () => {
      const data = category ? await getListingsByCategory(category) : await getListings();
      setListings(limit ? data.slice(0, limit) : data);
      setLoading(false);
    };
    fetch();
  }, [propListings, limit, category]);

  if (loading) return (
    <div className="flex justify-center py-20">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );

  if (listings.length === 0) return (
    <div className="text-center py-20 text-gray-500">
      <p className="text-4xl mb-3">🚗</p>
      <p className="font-medium">No listings found</p>
    </div>
  );

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {listings.map((car) => <CarCard key={car.id} car={car} />)}
      </div>
    </section>
  );
}