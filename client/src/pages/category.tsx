import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { CalculatorCard } from "@/components/calculator-card";
import { type Calculator, type Category } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: category, isLoading: categoryLoading, error: categoryError } = useQuery<Category>({
    queryKey: ["/api/categories", slug],
  });

  const { data: calculators = [], isLoading: calculatorsLoading } = useQuery<Calculator[]>({
    queryKey: ["/api/calculators/category", slug],
  });

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center" data-testid="category-loading">
            Loading category...
          </div>
        </div>
      </div>
    );
  }

  if (categoryError || !category) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold text-destructive mb-4">Category Not Found</h1>
              <p className="text-muted-foreground mb-6">
                The category you're looking for doesn't exist or has been moved.
              </p>
              <Link href="/">
                <Button data-testid="back-home-button">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getCategoryBackground = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-50 border-blue-200",
      green: "bg-green-50 border-green-200",
      red: "bg-red-50 border-red-200",
      purple: "bg-purple-50 border-purple-200",
      orange: "bg-orange-50 border-orange-200",
      yellow: "bg-yellow-50 border-yellow-200",
      indigo: "bg-indigo-50 border-indigo-200",
      gray: "bg-gray-50 border-gray-200",
    };
    return colorMap[color] || "bg-gray-50 border-gray-200";
  };

  const getIconForCategory = (icon: string) => {
    const iconMap: Record<string, string> = {
      calculator: "🔢",
      "dollar-sign": "💰",
      heartbeat: "💓",
      dna: "🧬",
      flask: "🧪",
      "hard-hat": "⛑️",
      "chart-line": "📈",
      cog: "⚙️",
    };
    return iconMap[icon] || "🔢";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" data-testid="breadcrumb">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <span className="text-foreground capitalize">{category.name}</span>
        </nav>

        {/* Category Header */}
        <div className={`rounded-lg border p-8 mb-8 ${getCategoryBackground(category.color)}`}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-6">
              <div className="text-6xl" data-testid="category-icon">
                {getIconForCategory(category.icon)}
              </div>
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2" data-testid="category-title">
                  {category.name} Calculators
                </h1>
                <p className="text-lg text-muted-foreground mb-4" data-testid="category-description">
                  {category.description}
                </p>
                <p className="text-sm text-muted-foreground" data-testid="category-count">
                  {calculators.length} calculators available
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Calculators Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6" data-testid="calculators-section-title">
            All {category.name} Calculators
          </h2>
          
          {calculatorsLoading ? (
            <div className="text-center text-muted-foreground py-12" data-testid="calculators-loading">
              Loading calculators...
            </div>
          ) : calculators.length === 0 ? (
            <div className="text-center py-12">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground mb-4" data-testid="no-calculators">
                    No calculators found in this category yet.
                  </p>
                  <Link href="/">
                    <Button variant="outline">
                      Browse All Categories
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="calculators-grid">
              {calculators.map((calculator) => (
                <CalculatorCard key={calculator.id} calculator={calculator} />
              ))}
            </div>
          )}
        </div>

        {/* Back Navigation */}
        <div className="text-center">
          <Link href="/">
            <Button variant="outline" data-testid="back-home-button">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to All Categories
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
