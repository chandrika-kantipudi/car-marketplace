import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { getListingById, CarListing } from "@/lib/data";
import { toast } from "@/components/ui/toaster";
import { MapPin, Fuel, Settings2, Calendar, Phone, Mail, CheckCircle, ArrowLeft, Edit2, Gauge, Loader2 } from "lucide-react";

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useUser();
  const [car, setCar] = useState<CarListing | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    if (id) {
      getListingById(id).then((data) => {
        setCar(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return (
    <div className="flex justify-center py-20">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );

  if (!car) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <p className="text-5xl">🔍</p>
      <p className="text-xl font-semibold text-gray-700">Listing not found</p>
      <Link to="/" className="text-blue-600 hover:underline">← Back to Home</Link>
    </div>
  );

  const isOwner = user?.id === car.user_id;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6">
        <ArrowLeft size={16} /> Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl overflow-hidden bg-gray-100 h-72 md:h-96">
            <img
              src={car.images?.[activeImg] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80"}
              alt={`${car.make} ${car.model}`}
              className="w-full h-full object-cover"
            />
          </div>

          {car.images && car.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {car.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition-all ${i === activeImg ? "border-blue-600" : "border-transparent"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-black text-gray-900">{car.year} {car.make} {car.model}</h1>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${car.condition === "new" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                  {car.condition === "new" ? "New" : "Used"}
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700 rounded-full">{car.category}</span>
              </div>
            </div>
            <p className="text-3xl font-black text-blue-600">${car.price.toLocaleString()}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: <Calendar size={18} />, label: "Year", value: car.year },
              { icon: <Gauge size={18} />, label: "Mileage", value: `${car.mileage.toLocaleString()} mi` },
              { icon: <Fuel size={18} />, label: "Fuel", value: car.fuel_type },
              { icon: <Settings2 size={18} />, label: "Trans.", value: car.transmission },
            ].map(({ icon, label, value }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-4 flex flex-col items-center gap-1 text-center">
                <div className="text-blue-600">{icon}</div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-sm font-semibold text-gray-900">{value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
            {car.color && <div className="bg-gray-50 rounded-xl px-4 py-3"><span className="text-gray-500">Color</span><p className="font-semibold">{car.color}</p></div>}
            {car.body_type && <div className="bg-gray-50 rounded-xl px-4 py-3"><span className="text-gray-500">Body</span><p className="font-semibold">{car.body_type}</p></div>}
            {car.location && <div className="bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-2"><MapPin size={14} className="text-gray-400 shrink-0" /><p className="font-semibold">{car.location}</p></div>}
          </div>

          {car.description && (
            <div className="bg-white rounded-2xl border p-6">
              <h3 className="font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">{car.description}</p>
            </div>
          )}

          {car.features && car.features.length > 0 && (
            <div className="bg-white rounded-2xl border p-6">
              <h3 className="font-bold text-gray-900 mb-4">Features & Options</h3>
              <div className="grid grid-cols-2 gap-2">
                {car.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={15} className="text-green-500 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl border p-6 sticky top-24">
            <h3 className="font-bold text-gray-900 mb-4">Seller Information</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                {car.seller_name?.charAt(0) || "S"}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{car.seller_name}</p>
                <p className="text-xs text-gray-500">{car.location}</p>
              </div>
            </div>

            {!showContact ? (
              <button
                onClick={() => { setShowContact(true); toast("Contact info revealed", "info"); }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Show Contact Info
              </button>
            ) : (
              <div className="space-y-3">
                {car.seller_phone && (
                  <a href={`tel:${car.seller_phone}`} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
                    <Phone size={18} className="text-green-600" />
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="font-semibold text-gray-900 text-sm">{car.seller_phone}</p>
                    </div>
                  </a>
                )}
                {car.seller_email && (
                  <a href={`mailto:${car.seller_email}`} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                    <Mail size={18} className="text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="font-semibold text-gray-900 text-sm truncate">{car.seller_email}</p>
                    </div>
                  </a>
                )}
              </div>
            )}

            {isOwner && (
              <Link to={`/edit-listing/${car.id}`}
                className="mt-3 w-full flex items-center justify-center gap-2 border border-gray-300 hover:border-blue-400 text-gray-700 font-medium py-2.5 rounded-xl transition-colors text-sm">
                <Edit2 size={15} /> Edit Listing
              </Link>
            )}

            <div className="mt-4 pt-4 border-t text-xs text-gray-400">
              Listed on {new Date(car.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}