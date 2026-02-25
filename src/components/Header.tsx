import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { Plus, Menu, X, Car } from "lucide-react";
import logo from "../assets/logo.svg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Car Marketplace" className="h-8" />
          <span className="font-bold text-lg text-gray-900 hidden sm:block">CarMarket</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <Link to="/search" className="hover:text-black transition-colors">Browse</Link>
          <Link to="/category/suv" className="hover:text-black transition-colors">SUVs</Link>
          <Link to="/category/sedan" className="hover:text-black transition-colors">Sedans</Link>
          <Link to="/category/electric" className="hover:text-black transition-colors">Electric</Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <SignedIn>
            <Link
              to="/my-listing"
              className="hidden sm:flex items-center gap-1 text-sm text-gray-600 hover:text-black transition-colors"
            >
              <Car size={16} />
              My Listings
            </Link>
            <Link
              to="/add-listing"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              <Plus size={16} />
              <span className="hidden sm:block">Add Listing</span>
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-sm font-medium text-gray-700 hover:text-black transition-colors">
                Sign In
              </button>
            </SignInButton>
            <SignInButton mode="modal">
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors">
                Get Started
              </button>
            </SignInButton>
          </SignedOut>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2 border-b">Home</Link>
          <Link to="/search" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2 border-b">Browse Cars</Link>
          <Link to="/category/suv" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2 border-b">SUVs</Link>
          <Link to="/category/sedan" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2 border-b">Sedans</Link>
          <Link to="/category/electric" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2 border-b">Electric</Link>
          <SignedIn>
            <Link to="/my-listing" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2 border-b">My Listings</Link>
            <Link to="/add-listing" onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2">+ Add Listing</Link>
          </SignedIn>
        </div>
      )}
    </header>
  );
}
