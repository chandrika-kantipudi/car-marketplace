import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search as SearchIcon } from "lucide-react";

const Search = () => {
  return (
    <div className="bg-white rounded-full shadow-md flex items-center gap-4 px-4 py-3 max-w-3xl mx-auto">
      
      {/* Cars */}
      <Select>
        <SelectTrigger className="w-30 border-none shadow-none">
          <SelectValue placeholder="Cars" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="new">New</SelectItem>
          <SelectItem value="used">Used</SelectItem>
        </SelectContent>
      </Select>

      {/* Car Make */}
      <Select>
        <SelectTrigger className="w-37.5 border-none shadow-none">
          <SelectValue placeholder="Car Make" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="bmw">BMW</SelectItem>
          <SelectItem value="audi">Audi</SelectItem>
          <SelectItem value="tesla">Tesla</SelectItem>
        </SelectContent>
      </Select>

      {/* Price */}
      <Select>
        <SelectTrigger className="w-30 border-none shadow-none">
          <SelectValue placeholder="Price" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="10">Below 10L</SelectItem>
          <SelectItem value="20">Below 20L</SelectItem>
          <SelectItem value="50">Below 50L</SelectItem>
        </SelectContent>
      </Select>

      {/* Search button */}
      <button className="bg-black text-white rounded-full p-3 ml-auto">
        <SearchIcon size={18} />
      </button>
    </div>
  );
};

export default Search;
