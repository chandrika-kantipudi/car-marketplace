import { Link } from "react-router-dom";
import { CAR_CATEGORIES } from "@/lib/data";

export default function CategoryList() {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
        {CAR_CATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            to={`/category/${cat.name.toLowerCase()}`}
            className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl border hover:border-blue-400 hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</div>
            <span className="text-xs font-medium text-gray-700 text-center">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
