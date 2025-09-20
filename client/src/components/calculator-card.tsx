import { Link } from "wouter";
import { Users, ArrowRight } from "lucide-react";
import { type Calculator } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CalculatorCardProps {
  calculator: Calculator;
}

const getIconForCalculator = (icon: string) => {
  // Map icon names to actual icons or use default
  const iconMap: Record<string, string> = {
    percentage: "📊",
    home: "🏠",
    weight: "⚖️",
    "square-root-alt": "√",
    circle: "⭕",
    "chart-line": "📈",
    calculator: "🔢",
    "dollar-sign": "💰",
    heartbeat: "💓",
    dna: "🧬",
    flask: "🧪",
    "hard-hat": "⛑️",
    cog: "⚙️",
  };
  return iconMap[icon] || "🔢";
};

const getCategoryColor = (category: string) => {
  const colorMap: Record<string, string> = {
    math: "bg-blue-100 text-blue-700",
    finance: "bg-green-100 text-green-700",
    health: "bg-red-100 text-red-700",
    biology: "bg-purple-100 text-purple-700",
    chemistry: "bg-orange-100 text-orange-700",
    construction: "bg-yellow-100 text-yellow-700",
    statistics: "bg-indigo-100 text-indigo-700",
    other: "bg-gray-100 text-gray-700",
  };
  return colorMap[category] || "bg-gray-100 text-gray-700";
};

export function CalculatorCard({ calculator }: CalculatorCardProps) {
  const formatUsage = (count?: number | null) => {
    if (!count) return "0 uses";
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M uses`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K uses`;
    return `${count} uses`;
  };

  return (
    <Link href={`/calculator/${calculator.slug}`}>
      <Card 
        className="calculator-card cursor-pointer h-full transition-all duration-200 hover:shadow-lg"
        data-testid={`calculator-card-${calculator.slug}`}
      >
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mr-4 text-2xl">
              {getIconForCalculator(calculator.icon)}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-card-foreground mb-2" data-testid={`calculator-title-${calculator.slug}`}>
                {calculator.name}
              </h3>
              <Badge 
                className={`text-xs ${getCategoryColor(calculator.category)} capitalize`}
                data-testid={`calculator-category-${calculator.slug}`}
              >
                {calculator.category}
              </Badge>
            </div>
          </div>
          <p 
            className="text-muted-foreground text-sm mb-4 line-clamp-3"
            data-testid={`calculator-description-${calculator.slug}`}
          >
            {calculator.description}
          </p>
          <div className="flex items-center justify-between">
            <span 
              className="text-muted-foreground text-sm flex items-center"
              data-testid={`calculator-usage-${calculator.slug}`}
            >
              <Users className="h-4 w-4 mr-1" />
              {formatUsage(calculator.usageCount)}
            </span>
            <ArrowRight className="h-5 w-5 text-primary" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
