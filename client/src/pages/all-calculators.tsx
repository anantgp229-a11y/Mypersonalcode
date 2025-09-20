import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Navbar } from "@/components/navbar";
import { SearchSection } from "@/components/search-section";
import { CalculatorCard } from "@/components/calculator-card";
import { type Calculator } from "@shared/schema";

export default function AllCalculators() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [displayedCalculators, setDisplayedCalculators] = useState<Calculator[]>([]);

  // Parse URL parameters
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const search = urlParams.get("search");
    const category = urlParams.get("category");
    
    if (search) {
      setSearchQuery(search);
    }
    if (category) {
      setSelectedCategory(category);
    }
  }, [location]);

  // Fetch all calculators
  const { data: allCalculators = [], isLoading: loadingAll } = useQuery<Calculator[]>({
    queryKey: ["/api/calculators"],
  });

  // Fetch search results
  const { data: searchResults = [], isLoading: loadingSearch } = useQuery<Calculator[]>({
    queryKey: ["/api/calculators/search"],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set("q", searchQuery);
      const response = await fetch(`/api/calculators/search?${params}`);
      if (!response.ok) {
        throw new Error("Failed to search calculators");
      }
      return response.json();
    },
    enabled: searchQuery.trim().length > 0,
  });

  // Fetch calculators by category
  const { data: categoryCalculators = [], isLoading: loadingCategory } = useQuery<Calculator[]>({
    queryKey: ["/api/calculators/category", selectedCategory],
    enabled: selectedCategory !== "all",
  });

  // Update displayed calculators based on filters
  useEffect(() => {
    let calculators: Calculator[] = [];

    if (searchQuery.trim()) {
      // If there's a search query, start with search results
      calculators = searchResults;
      
      // Apply category filter to search results if a specific category is selected
      if (selectedCategory !== "all") {
        calculators = calculators.filter(calc => calc.category === selectedCategory);
      }
    } else if (selectedCategory === "all") {
      calculators = allCalculators;
    } else {
      calculators = categoryCalculators;
    }

    setDisplayedCalculators(calculators);
  }, [searchQuery, selectedCategory, allCalculators, searchResults, categoryCalculators]);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    // Update URL without navigation
    const url = new URL(window.location.href);
    if (query.trim()) {
      url.searchParams.set("search", query);
    } else {
      url.searchParams.delete("search");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    // Update URL without navigation
    const url = new URL(window.location.href);
    if (category !== "all") {
      url.searchParams.set("category", category);
    } else {
      url.searchParams.delete("category");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const handleSearch = () => {
    // Search is handled automatically by the useEffect hooks
  };

  const isLoading = loadingAll || loadingSearch || loadingCategory;

  const getResultsText = () => {
    if (searchQuery.trim()) {
      return `Search results for "${searchQuery}"`;
    }
    if (selectedCategory === "all") {
      return "All Calculators";
    }
    return `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Calculators`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <SearchSection
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="results-title">
            {getResultsText()}
          </h1>
          <p className="text-muted-foreground" data-testid="results-count">
            {isLoading 
              ? "Loading..." 
              : `${displayedCalculators.length} calculator${displayedCalculators.length !== 1 ? 's' : ''} found`
            }
          </p>
        </div>

        {/* Results Grid */}
        {isLoading ? (
          <div className="text-center py-12" data-testid="results-loading">
            <p className="text-muted-foreground">Loading calculators...</p>
          </div>
        ) : displayedCalculators.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-4" data-testid="no-results-title">
              No calculators found
            </h2>
            <p className="text-muted-foreground mb-8" data-testid="no-results-message">
              {searchQuery.trim() 
                ? `No calculators match "${searchQuery}". Try a different search term.`
                : "No calculators found in this category."
              }
            </p>
            <div className="space-y-4">
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  const url = new URL(window.location.href);
                  url.searchParams.delete("search");
                  url.searchParams.delete("category");
                  window.history.replaceState({}, "", url.toString());
                }}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                data-testid="clear-filters-button"
              >
                Clear Filters
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="calculators-grid">
              {displayedCalculators.map((calculator) => (
                <CalculatorCard key={calculator.id} calculator={calculator} />
              ))}
            </div>

            {/* Load More Button (if needed) */}
            {displayedCalculators.length >= 20 && (
              <div className="text-center mt-12">
                <p className="text-muted-foreground">
                  Showing {displayedCalculators.length} calculators
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
