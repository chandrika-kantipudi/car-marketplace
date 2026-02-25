import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUser, SignInButton } from "@clerk/clerk-react";
import { getListingsByUser, deleteListing, CarListing } from "@/lib/data";
import { toast } from "@/components/ui/toaster";
import { Edit2, Trash2, Plus, MapPin, DollarSign, Loader2 } from "lucide-react";

export default function MyListing() {
  const { user, isSignedIn } = useUser();
  const [listings, setListings] = useState<CarListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      getListingsByUser(user.id).then((data) => {
        setListings(data);
        setLoading(false);
      });
    }
  }, [user?.id]);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this listing?")) return;
    const success = await deleteListing(id);
    if (success) {
      setListings((prev) => prev.filter((l) => l.id !== id));
      toast("Listing deleted", "info");
    } else {
      toast("Failed to delete", "error");
    }
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-xl font-semibold text-gray-700">Sign in to view your listings</p>
        <SignInButton mode="modal">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium">Sign In</button>
        </SignInButton>
      </div>
    );
  }

  if (loading) return (
    <div className="flex justify-center py-20">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Listings</h1>
          <p className="text-gray-500 mt-1">{listings.length} listing{listings.length !== 1 ? "s" : ""}</p>
        </div>
        <Link to="/add-listing" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-colors">
          <Plus size={18} /> Add New
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-2xl">
          <p className="text-4xl mb-3">🚗</p>
          <p className="text-gray-600 font-medium mb-2">No listings yet</p>
          <p className="text-gray-400 text-sm mb-6">Post your first car listing to get started</p>
          <Link to="/add-listing" className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium">Post a Listing</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {listings.map((car) => (
            <div key={car.id} className="bg-white rounded-2xl border overflow-hidden flex">
              <img
                src={car.images?.[0] || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80"}
                alt={`${car.make} ${car.model}`}
                className="w-32 h-full object-cover shrink-0"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">{car.year} {car.make} {car.model}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><DollarSign size={13} />{car.price.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><MapPin size={13} />{car.location || "N/A"}</span>
                  </div>
                  <span className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full ${car.condition === "new" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                    {car.condition}
                  </span>
                </div>
                <div className="flex gap-2 mt-3">
                  <Link to={`/edit-listing/${car.id}`}
                    className="flex items-center gap-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors">
                    <Edit2 size={13} /> Edit
                  </Link>
                  <button onClick={() => handleDelete(car.id)}
                    className="flex items-center gap-1 text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-full transition-colors">
                    <Trash2 size={13} /> Delete
                  </button>
                  <Link to={`/listing/${car.id}`}
                    className="flex items-center gap-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1.5 rounded-full transition-colors">
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}