import { Link } from "react-router-dom";
import { MapPin, Fuel, Settings2, Calendar } from "lucide-react";
import { CarListing } from "@/lib/data";

interface CarCardProps {
  car: CarListing;
}

export default function CarCard({ car }: CarCardProps) {
  const imgSrc = car.images?.[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80";

  return (
    <Link to={`/listing/${car.id}`} className="group block bg-white rounded-2xl overflow-hidden border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={imgSrc}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${car.condition === "new" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
            {car.condition === "new" ? "New" : "Used"}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 text-xs font-semibold bg-blue-600 text-white rounded-full">
            {car.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-bold text-gray-900 text-lg leading-tight">
              {car.year} {car.make} {car.model}
            </h3>
          </div>
          <p className="text-blue-600 font-bold text-lg whitespace-nowrap ml-2">
            ${car.price.toLocaleString()}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mt-2">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {car.year}
          </span>
          <span className="flex items-center gap-1">
            <Fuel size={12} />
            {car.fuelType}
          </span>
          <span className="flex items-center gap-1">
            <Settings2 size={12} />
            {car.transmission}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={12} />
            {car.location}
          </span>
        </div>

        {car.mileage > 0 && (
          <p className="text-xs text-gray-400 mt-2">{car.mileage.toLocaleString()} miles</p>
        )}
      </div>
    </Link>
  );
}
