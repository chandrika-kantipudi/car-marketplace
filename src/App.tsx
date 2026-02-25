import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AddListing from "./pages/AddListing";
import MyListing from "./pages/MyListing";
import EditListing from "./pages/EditListing";
import ListingDetail from "./pages/ListingDetail";
import SearchPage from "./pages/SearchPage";
import CategoryPage from "./pages/CategoryPage";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-listing" element={<AddListing />} />
        <Route path="/my-listing" element={<MyListing />} />
        <Route path="/edit-listing/:id" element={<EditListing />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/category/:category" element={<CategoryPage />} />
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;
