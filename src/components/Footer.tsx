import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src={logo} alt="CarMarket" className="h-7 brightness-0 invert" />
            <span className="text-white font-bold text-lg">CarMarket</span>
          </div>
          <p className="text-sm">The easiest way to buy and sell cars online. Trusted by thousands.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Browse</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/search" className="hover:text-white transition-colors">All Cars</Link></li>
            <li><Link to="/category/suv" className="hover:text-white transition-colors">SUVs</Link></li>
            <li><Link to="/category/sedan" className="hover:text-white transition-colors">Sedans</Link></li>
            <li><Link to="/category/electric" className="hover:text-white transition-colors">Electric</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Sell</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/add-listing" className="hover:text-white transition-colors">Post a Listing</Link></li>
            <li><Link to="/my-listing" className="hover:text-white transition-colors">My Listings</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><span className="hover:text-white transition-colors cursor-pointer">About Us</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Contact</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-xs">
        © {new Date().getFullYear()} CarMarket. All rights reserved.
      </div>
    </footer>
  );
}
