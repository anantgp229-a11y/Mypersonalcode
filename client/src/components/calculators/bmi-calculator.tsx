import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { calculateBMI, type CalculationResult } from "@/lib/calculator-utils";

export function BMICalculator() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const calculationResult = calculateBMI({ weight, height });
    setResult(calculationResult);
  };

  useEffect(() => {
    if (weight && height) {
      calculate();
    }
  }, [weight, height]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Measurements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="weight" className="text-sm font-medium mb-2 block">
                Weight (kg)
              </Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70"
                data-testid="input-weight"
              />
            </div>
            
            <div>
              <Label htmlFor="height" className="text-sm font-medium mb-2 block">
                Height (cm)
              </Label>
              <Input
                id="height"
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="175"
                data-testid="input-height"
              />
            </div>
            
            <Button 
              onClick={calculate} 
              className="w-full"
              data-testid="button-calculate"
            >
              Calculate BMI
            </Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Your BMI</CardTitle>
          </CardHeader>
          <CardContent>
            {result && (
              <div className="space-y-4">
                <div 
                  className="text-4xl font-bold text-primary mb-4"
                  data-testid="result-value"
                >
                  {result.value}
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  {result.explanation && (
                    <div data-testid="result-explanation">
                      {result.explanation}
                    </div>
                  )}
                  {result.additionalInfo && (
                    <div data-testid="result-additional-info">
                      {result.additionalInfo}
                    </div>
                  )}
                  {result.formula && (
                    <div data-testid="result-formula">
                      <strong>Formula:</strong> {result.formula}
                    </div>
                  )}
                </div>
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">BMI Categories:</h4>
                  <ul className="text-sm space-y-1">
                    <li>Underweight: Below 18.5</li>
                    <li>Normal weight: 18.5 - 24.9</li>
                    <li>Overweight: 25 - 29.9</li>
                    <li>Obese: 30 and above</li>
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
