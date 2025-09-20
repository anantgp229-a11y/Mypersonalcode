import { useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { type Calculator, type CalculatorField } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Users, ArrowLeft, Share2 } from "lucide-react";
import { Link } from "wouter";
import { performCalculation, validateInputs, type CalculationResult } from "@/lib/calculator-utils";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Calculator() {
  const { slug } = useParams<{ slug: string }>();
  const [inputs, setInputs] = useState<Record<string, any>>({});
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const { toast } = useToast();

  const { data: calculator, isLoading, error } = useQuery<Calculator>({
    queryKey: ["/api/calculators", slug],
  });

  const incrementUsageMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/calculators/${slug}/use`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/calculators", slug] });
    },
  });

  const saveCalculationMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/calculations", data),
  });

  useEffect(() => {
    if (calculator && calculator.fields) {
      // Initialize inputs with default values
      const initialInputs: Record<string, any> = {};
      (calculator.fields as CalculatorField[]).forEach(field => {
        if (field.type === 'select' && field.options && field.options.length > 0) {
          initialInputs[field.id] = field.options[0].value;
        } else {
          initialInputs[field.id] = "";
        }
      });
      setInputs(initialInputs);
    }
  }, [calculator]);

  const handleInputChange = (fieldId: string, value: any) => {
    setInputs(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleCalculate = () => {
    if (!calculator || !slug) return;

    const validationErrors = validateInputs(calculator.fields as CalculatorField[], inputs);
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    
    try {
      const calculationResult = performCalculation(slug, inputs);
      setResult(calculationResult);
      
      // Increment usage count
      incrementUsageMutation.mutate();
      
      // Save calculation
      if (calculator.id) {
        saveCalculationMutation.mutate({
          calculatorId: calculator.id,
          inputs,
          result: calculationResult,
        });
      }
      
    } catch (error) {
      toast({
        title: "Calculation Error",
        description: "There was an error performing the calculation. Please check your inputs.",
        variant: "destructive",
      });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: calculator?.name,
        text: calculator?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Calculator link has been copied to clipboard",
      });
    }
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

  const formatUsage = (count?: number | null) => {
    if (!count) return "0 uses";
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M uses`;
    if (count >= 1000) return `${(count / 1000).toFixed(0)}K uses`;
    return `${count} uses`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center" data-testid="calculator-loading">
            Loading calculator...
          </div>
        </div>
      </div>
    );
  }

  if (error || !calculator) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold text-destructive mb-4">Calculator Not Found</h1>
              <p className="text-muted-foreground mb-6">
                The calculator you're looking for doesn't exist or has been moved.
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" data-testid="breadcrumb">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href={`/category/${calculator.category}`} className="hover:text-primary capitalize">
            {calculator.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{calculator.name}</span>
        </nav>

        {/* Calculator Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <h1 className="text-3xl font-bold text-foreground" data-testid="calculator-title">
                  {calculator.name}
                </h1>
                <Badge className={`${getCategoryColor(calculator.category)} capitalize`}>
                  {calculator.category}
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg mb-4" data-testid="calculator-description">
                {calculator.description}
              </p>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span className="flex items-center" data-testid="calculator-usage">
                  <Users className="h-4 w-4 mr-1" />
                  {formatUsage(calculator.usageCount)}
                </span>
                {calculator.formula && (
                  <span data-testid="calculator-formula">
                    <strong>Formula:</strong> {calculator.formula}
                  </span>
                )}
              </div>
            </div>
            <div className="flex space-x-2 mt-4 md:mt-0">
              <Button variant="outline" onClick={handleShare} data-testid="share-button">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Calculator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle>Input Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {(() => {
                if (!calculator.fields || !Array.isArray(calculator.fields)) return null;
                
                const fields = calculator.fields as CalculatorField[];
                return fields
                  .filter((field): field is CalculatorField => 
                    field && typeof field === 'object' && 'id' in field && 'type' in field
                  )
                  .map((field) => (
                    <div key={field.id}>
                      <Label htmlFor={field.id} className="text-sm font-medium mb-2 block">
                        {field.label} {field.required && <span className="text-destructive">*</span>}
                      </Label>
                      
                      {field.type === "number" && (
                        <div className="flex items-center space-x-2">
                          <Input
                            id={field.id}
                            type="number"
                            value={inputs[field.id] || ""}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            placeholder={field.placeholder}
                            min={field.min}
                            max={field.max}
                            step={field.id.includes("rate") || field.id.includes("weight") ? "0.01" : "1"}
                            className="flex-1"
                            data-testid={`input-${field.id}`}
                          />
                          {field.unit && (
                            <span className="text-muted-foreground text-sm">{field.unit}</span>
                          )}
                        </div>
                      )}
                      
                      {field.type === "select" && field.options && (
                        <Select 
                          value={inputs[field.id] || ""} 
                          onValueChange={(value) => handleInputChange(field.id, value)}
                        >
                          <SelectTrigger data-testid={`select-${field.id}`}>
                            <SelectValue placeholder={field.placeholder} />
                          </SelectTrigger>
                          <SelectContent>
                            {field.options.map((option) => (
                              <SelectItem 
                                key={option.value} 
                                value={option.value}
                                data-testid={`option-${field.id}-${option.value}`}
                              >
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      
                      {field.type === "text" && (
                        <Input
                          id={field.id}
                          type="text"
                          value={inputs[field.id] || ""}
                          onChange={(e) => handleInputChange(field.id, e.target.value)}
                          placeholder={field.placeholder}
                          data-testid={`input-${field.id}`}
                        />
                      )}
                    </div>
                  ));
              })()}
              
              {errors.length > 0 && (
                <div className="space-y-2" data-testid="validation-errors">
                  {errors.map((error, index) => (
                    <p key={index} className="text-sm text-destructive">
                      {error}
                    </p>
                  ))}
                </div>
              )}
              
              <Button 
                onClick={handleCalculate} 
                className="w-full"
                data-testid="calculate-button"
              >
                Calculate
              </Button>
            </CardContent>
          </Card>

          {/* Result Section */}
          <Card>
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="space-y-4">
                  <div 
                    className="text-4xl font-bold text-primary mb-4"
                    data-testid="result-value"
                  >
                    {result.value}
                    {result.unit && <span className="text-lg text-muted-foreground ml-2">{result.unit}</span>}
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    {result.formula && (
                      <div data-testid="result-formula">
                        <strong>Formula:</strong> {result.formula}
                      </div>
                    )}
                    {result.explanation && (
                      <div data-testid="result-explanation">
                        <strong>Explanation:</strong> {result.explanation}
                      </div>
                    )}
                    {result.additionalInfo && (
                      <div data-testid="result-additional-info">
                        <strong>Additional Info:</strong> {result.additionalInfo}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground" data-testid="no-result">
                  <p>Enter values and click calculate to see the result</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Back to Categories */}
        <div className="mt-8 text-center">
          <Link href={`/category/${calculator.category}`}>
            <Button variant="outline" data-testid="back-to-category-button">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to {calculator.category} calculators
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
