import { supabase } from "./supabase";

export interface CarListing {
  id: string;
  user_id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  condition: string;
  category: string;
  description: string;
  images: string[];
  features: string[];
  color: string;
  body_type: string;
  location: string;
  seller_name: string;
  seller_email: string;
  seller_phone: string;
  created_at: string;
}

export const getListings = async (): Promise<CarListing[]> => {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data || [];
};

export const getListingById = async (id: string): Promise<CarListing | null> => {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();
  if (error) { console.error(error); return null; }
  return data;
};

export const getListingsByUser = async (userId: string): Promise<CarListing[]> => {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data || [];
};

export const getListingsByCategory = async (category: string): Promise<CarListing[]> => {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .ilike("category", category)
    .order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data || [];
};

export const searchListings = async (query: string, make?: string, maxPrice?: number): Promise<CarListing[]> => {
  let q = supabase.from("listings").select("*");
  if (query) q = q.or(`make.ilike.%${query}%,model.ilike.%${query}%,location.ilike.%${query}%`);
  if (make && make !== "all") q = q.ilike("make", make);
  if (maxPrice) q = q.lte("price", maxPrice);
  const { data, error } = await q.order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return data || [];
};

export const saveListing = async (listing: Omit<CarListing, "id" | "created_at">): Promise<CarListing | null> => {
  const { data, error } = await supabase
    .from("listings")
    .insert(listing)
    .select()
    .single();
  if (error) { console.error(error); return null; }
  return data;
};

export const updateListing = async (id: string, listing: Partial<CarListing>): Promise<CarListing | null> => {
  const { data, error } = await supabase
    .from("listings")
    .update(listing)
    .eq("id", id)
    .select()
    .single();
  if (error) { console.error(error); return null; }
  return data;
};

export const deleteListing = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from("listings")
    .delete()
    .eq("id", id);
  if (error) { console.error(error); return false; }
  return true;
};

export const CAR_MAKES = [
  "Toyota", "Honda", "Ford", "Chevrolet", "BMW", "Mercedes-Benz",
  "Audi", "Volkswagen", "Hyundai", "Kia", "Nissan", "Mazda",
  "Subaru", "Tesla", "Jeep", "Ram", "GMC", "Lexus", "Acura", "Infiniti",
];

export const CAR_CATEGORIES = [
  { name: "SUV", icon: "🚙" },
  { name: "Sedan", icon: "🚗" },
  { name: "Hatchback", icon: "🚘" },
  { name: "Coupe", icon: "🏎️" },
  { name: "Truck", icon: "🛻" },
  { name: "Van", icon: "🚐" },
  { name: "Convertible", icon: "🚗" },
  { name: "Electric", icon: "⚡" },
];

export const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];
export const TRANSMISSIONS = ["Automatic", "Manual", "CVT"];
export const BODY_TYPES = ["Sedan", "SUV", "Hatchback", "Coupe", "Truck", "Van", "Convertible", "Wagon"];
export const COLORS = ["White", "Black", "Silver", "Gray", "Red", "Blue", "Green", "Yellow", "Brown", "Orange"];