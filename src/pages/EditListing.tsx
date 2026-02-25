import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { getListingById, updateListing, CAR_MAKES, FUEL_TYPES, TRANSMISSIONS, BODY_TYPES, COLORS, CAR_CATEGORIES } from "@/lib/data";
import { toast } from "@/components/ui/toaster";
import { Loader2, Upload, X, Plus } from "lucide-react";

const FEATURES_LIST = [
  "Bluetooth", "Navigation", "Backup Camera", "Heated Seats", "Sunroof",
  "Apple CarPlay", "Android Auto", "Leather Seats", "4WD/AWD", "Cruise Control",
  "Parking Sensors", "Remote Start", "Third Row Seating", "Towing Package",
  "Premium Sound", "Blind Spot Monitor",
];

export default function EditListing() {
  const { id } = useParams();
  const { user } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [images, setImages] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [form, setForm] = useState({
    make: "", model: "", year: new Date().getFullYear(), price: "",
    mileage: "", fuel_type: "", transmission: "", condition: "used",
    category: "", description: "", color: "", body_type: "",
    location: "", seller_phone: "",
  });

  useEffect(() => {
    if (!id) return;
    getListingById(id).then((listing) => {
      if (!listing) { toast("Listing not found", "error"); navigate("/my-listing"); return; }
      setForm({
        make: listing.make, model: listing.model, year: listing.year,
        price: String(listing.price), mileage: String(listing.mileage),
        fuel_type: listing.fuel_type, transmission: listing.transmission,
        condition: listing.condition, category: listing.category,
        description: listing.description, color: listing.color,
        body_type: listing.body_type, location: listing.location,
        seller_phone: listing.seller_phone,
      });
      setImages(listing.images || []);
      setFeatures(listing.features || []);
      setFetching(false);
    });
  }, [id]);

  const set = (field: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) setImages((prev) => [...prev, ev.target!.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const toggleFeature = (f: string) =>
    setFeatures((prev) => prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setLoading(true);
    const result = await updateListing(id, {
      make: form.make, model: form.model, year: Number(form.year),
      price: Number(form.price), mileage: Number(form.mileage) || 0,
      fuel_type: form.fuel_type, transmission: form.transmission,
      condition: form.condition, category: form.category,
      description: form.description, images, features,
      color: form.color, body_type: form.body_type,
      location: form.location, seller_phone: form.seller_phone,
    });
    setLoading(false);
    if (result) {
      toast("Listing updated successfully!");
      navigate("/my-listing");
    } else {
      toast("Failed to update listing", "error");
    }
  };

  if (fetching) return (
    <div className="flex justify-center py-20">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Listing</h1>
      <p className="text-gray-500 mb-8">Update your car listing details below.</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-2xl border p-6 space-y-4">
          <h2 className="font-semibold text-gray-800 text-lg">Basic Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Make *</label>
              <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.make} onChange={(e) => set("make", e.target.value)} required>
                <option value="">Select Make</option>
                {CAR_MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Model *</label>
              <input className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.model} onChange={(e) => set("model", e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
              <input type="number" min="1990" max={new Date().getFullYear() + 1}
                className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.year} onChange={(e) => set("year", e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
              <input type="number" min="0"
                className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.price} onChange={(e) => set("price", e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mileage</label>
              <input type="number" min="0"
                className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.mileage} onChange={(e) => set("mileage", e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
              <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.condition} onChange={(e) => set("condition", e.target.value)}>
                <option value="used">Used</option>
                <option value="new">New</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6 space-y-4">
          <h2 className="font-semibold text-gray-800 text-lg">Vehicle Details</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Category", field: "category", options: CAR_CATEGORIES.map((c) => c.name) },
              { label: "Body Type", field: "body_type", options: BODY_TYPES },
              { label: "Fuel Type", field: "fuel_type", options: FUEL_TYPES },
              { label: "Transmission", field: "transmission", options: TRANSMISSIONS },
              { label: "Color", field: "color", options: COLORS },
            ].map(({ label, field, options }) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <select className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={(form as any)[field]} onChange={(e) => set(field, e.target.value)}>
                  <option value="">Select {label}</option>
                  {options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="City, State" value={form.location} onChange={(e) => set("location", e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea rows={4} className="w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              value={form.description} onChange={(e) => set("description", e.target.value)} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <h2 className="font-semibold text-gray-800 text-lg mb-4">Features</h2>
          <div className="flex flex-wrap gap-2">
            {FEATURES_LIST.map((f) => (
              <button type="button" key={f} onClick={() => toggleFeature(f)}
                className={`px-3 py-1.5 text-sm rounded-full border transition-all ${features.includes(f) ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 border-gray-300 hover:border-blue-400"}`}>
                {features.includes(f) ? "✓ " : ""}{f}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <h2 className="font-semibold text-gray-800 text-lg mb-4">Photos</h2>
          <div className="flex gap-3 flex-wrap">
            {images.map((img, i) => (
              <div key={i} className="relative w-28 h-20 rounded-xl overflow-hidden border group">
                <img src={img} alt="" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setImages((prev) => prev.filter((_, j) => j !== i))}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <X size={12} />
                </button>
              </div>
            ))}
            <label className="w-28 h-20 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all">
              <Upload size={18} className="text-gray-400 mb-1" />
              <span className="text-xs text-gray-400">Upload</span>
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
            </label>
            <button type="button" onClick={() => { const url = prompt("Image URL:"); if (url) setImages((prev) => [...prev, url]); }}
              className="w-28 h-20 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-all">
              <Plus size={18} className="text-gray-400 mb-1" />
              <span className="text-xs text-gray-400">Add URL</span>
            </button>
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold py-3 rounded-2xl transition-colors flex items-center justify-center gap-2">
          {loading && <Loader2 className="w-5 h-5 animate-spin" />}
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}