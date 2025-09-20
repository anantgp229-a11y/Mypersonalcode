import { Link } from "wouter";
import { type Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
}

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

const getCategoryBackground = (color: string) => {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    red: "bg-red-100 text-red-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
    yellow: "bg-yellow-100 text-yellow-600",
    indigo: "bg-indigo-100 text-indigo-600",
    gray: "bg-gray-100 text-gray-600",
  };
  return colorMap[color] || "bg-gray-100 text-gray-600";
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/category/${category.slug}`}>
      <div 
        className="text-center group cursor-pointer transition-all duration-200 hover:transform hover:scale-105"
        data-testid={`category-card-${category.slug}`}
      >
        <div className={`category-icon ${getCategoryBackground(category.color)} mx-auto text-2xl`}>
          {getIconForCategory(category.icon)}
        </div>
        <h3 
          className="font-semibold group-hover:text-primary transition-colors"
          data-testid={`category-title-${category.slug}`}
        >
          {category.name}
        </h3>
        <p 
          className="text-sm text-muted-foreground"
          data-testid={`category-count-${category.slug}`}
        >
          {category.calculatorCount}+ calculators
        </p>
      </div>
    </Link>
  );
}
