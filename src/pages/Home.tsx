import Hero from "@/components/Hero";
import CategoryList from "@/components/CategoryList";
import CarList from "@/components/CarList";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoryList />
      <CarList title="Latest Listings" limit={8} />
      <Footer />
    </main>
  );
}
