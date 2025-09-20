import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/all?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <section className="hero-gradient text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
          Your life in<br />
          <span className="text-accent-foreground">3747 free</span><br />
          calculators
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90" data-testid="hero-subtitle">
          From finance to health, from math to science - we've got you covered
        </p>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search calculators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 text-lg rounded-full border-0 text-foreground focus:outline-none focus:ring-2 focus:ring-accent pr-20"
              data-testid="hero-search-input"
            />
            <Button
              type="submit"
              className="absolute right-2 top-2 bg-accent text-accent-foreground px-6 py-2 rounded-full hover:bg-accent/90 transition-colors"
              data-testid="hero-search-button"
            >
              <Search className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
