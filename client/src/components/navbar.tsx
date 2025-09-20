import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { type Category } from "@shared/schema";

export function Navbar() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/all?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" data-testid="nav-logo">
                <h1 className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors">
                  TheAllCalci
                </h1>
              </Link>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <div className="relative group">
                  <button 
                    className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium flex items-center transition-colors"
                    data-testid="nav-categories"
                  >
                    Categories <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  <div className="absolute left-0 top-full mt-1 w-56 bg-card rounded-lg shadow-lg border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-2">
                      {categories.slice(0, 8).map((category) => (
                        <Link 
                          key={category.id} 
                          href={`/category/${category.slug}`}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                          data-testid={`nav-category-${category.slug}`}
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                <Link 
                  href="/all" 
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-all-calculators"
                >
                  All Calculators
                </Link>
                <Link 
                  href="/about" 
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-about"
                >
                  About
                </Link>
              </div>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              <form onSubmit={handleSearch} className="flex items-center space-x-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search calculators..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="px-3 py-2 pl-10 text-sm bg-muted border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring w-64"
                    data-testid="nav-search-input"
                  />
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                </div>
                <Button 
                  type="submit" 
                  size="sm" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="nav-search-button"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="nav-mobile-menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card">
              <form onSubmit={handleSearch} className="flex mb-4">
                <input
                  type="text"
                  placeholder="Search calculators..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-3 py-2 text-sm bg-muted border border-border rounded-l-md focus:outline-none focus:ring-2 focus:ring-ring"
                  data-testid="nav-mobile-search-input"
                />
                <Button 
                  type="submit" 
                  size="sm" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-l-none"
                  data-testid="nav-mobile-search-button"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </form>
              
              <div className="space-y-1">
                <div className="text-sm font-medium text-muted-foreground px-3 py-2">Categories</div>
                {categories.slice(0, 8).map((category) => (
                  <Link
                    key={category.id}
                    href={`/category/${category.slug}`}
                    className="block px-6 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    data-testid={`nav-mobile-category-${category.slug}`}
                  >
                    {category.name}
                  </Link>
                ))}
                <Link
                  href="/all"
                  className="block px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                  data-testid="nav-mobile-all-calculators"
                >
                  All Calculators
                </Link>
                <Link
                  href="/about"
                  className="block px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                  data-testid="nav-mobile-about"
                >
                  About
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
