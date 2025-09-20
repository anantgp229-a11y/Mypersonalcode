import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { CalculatorCard } from "@/components/calculator-card";
import { CategoryCard } from "@/components/category-card";
import { PercentageCalculator } from "@/components/calculators/percentage-calculator";
import { type Calculator, type Category } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  const { data: featuredCalculators = [], isLoading: loadingCalculators } = useQuery<Calculator[]>({
    queryKey: ["/api/calculators/featured"],
  });

  const { data: categories = [], isLoading: loadingCategories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const mediaLogos = [
    "The Guardian", "NY Times", "Forbes", "WashPost", "NatGeo", "Wired",
    "Nature", "Cosmopolitan", "TechCrunch", "Business Insider", "CNN", "Newsweek"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      {/* Featured Media Section */}
      <section className="bg-muted py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-muted-foreground font-medium mb-8" data-testid="media-section-title">
            Featured in
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {mediaLogos.map((logo, index) => (
              <div 
                key={index}
                className="media-logo w-24 h-12 bg-gray-300 rounded flex items-center justify-center text-xs font-medium"
                data-testid={`media-logo-${index}`}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="categories-section-title">
            Calculator Categories
          </h2>
          {loadingCategories ? (
            <div className="text-center text-muted-foreground" data-testid="categories-loading">
              Loading categories...
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {categories.slice(0, 6).map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Most Popular Calculators */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="popular-section-title">
            Most Popular Calculators
          </h2>
          {loadingCalculators ? (
            <div className="text-center text-muted-foreground" data-testid="calculators-loading">
              Loading calculators...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCalculators.map((calculator) => (
                <CalculatorCard key={calculator.id} calculator={calculator} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/all">
              <Button 
                className="bg-primary text-primary-foreground px-8 py-3 hover:bg-primary/90 transition-colors"
                data-testid="view-all-calculators-button"
              >
                View All 3747 Calculators
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Sample Calculator Interface */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="demo-calculator-title">
            Try Our Percentage Calculator
          </h2>
          <Card>
            <CardContent className="p-8">
              <PercentageCalculator />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8" data-testid="about-preview-title">
              About TheAllCalci
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              In a surprisingly large part, our reality consists of calculable problems. Should I buy or rent? 
              What's my ideal calorie intake? Can I afford to take this loan? How many lemonades do I need to sell to break even?
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Often, we don't solve these problems because we lack knowledge, skills, time, or willingness to calculate. 
              And then we make bad, uninformed decisions. TheAllCalci is here to change all that.
            </p>
            <p className="text-xl font-semibold text-primary mb-8">
              We are working on technology that will make every* calculation-based problem trivial for anyone to solve.
            </p>
            <p className="text-sm text-muted-foreground italic mb-8">*within reason</p>
            
            <Link href="/about">
              <Button 
                variant="outline" 
                className="px-8 py-3"
                data-testid="read-more-about-button"
              >
                Read More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">TheAllCalci</h3>
              <p className="text-muted-foreground">
                Making every calculation-based problem trivial for anyone to solve.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-muted-foreground">
                {categories.slice(0, 4).map((category) => (
                  <li key={category.id}>
                    <Link 
                      href={`/category/${category.slug}`} 
                      className="hover:text-primary transition-colors"
                      data-testid={`footer-category-${category.slug}`}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Popular</h4>
              <ul className="space-y-2 text-muted-foreground">
                {featuredCalculators.slice(0, 4).map((calculator) => (
                  <li key={calculator.id}>
                    <Link 
                      href={`/calculator/${calculator.slug}`} 
                      className="hover:text-primary transition-colors"
                      data-testid={`footer-calculator-${calculator.slug}`}
                    >
                      {calculator.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors" data-testid="footer-about">
                    About Us
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-contact">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-privacy">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors" data-testid="footer-terms">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p data-testid="footer-copyright">
              &copy; 2024 TheAllCalci. All rights reserved. | 3747 free calculators for your everyday needs.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
