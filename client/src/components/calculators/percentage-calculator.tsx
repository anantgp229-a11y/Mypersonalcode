import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { calculatePercentage, type CalculationResult } from "@/lib/calculator-utils";

export function PercentageCalculator() {
  const [percentage, setPercentage] = useState("25");
  const [total, setTotal] = useState("200");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const calculationResult = calculatePercentage({ percentage, total });
    setResult(calculationResult);
  };

  useEffect(() => {
    if (percentage && total) {
      calculate();
    }
  }, [percentage, total]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Input Values</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="percentage" className="text-sm font-medium mb-2 block">
                What is
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="percentage"
                  type="number"
                  value={percentage}
                  onChange={(e) => setPercentage(e.target.value)}
                  placeholder="25"
                  className="flex-1"
                  data-testid="input-percentage"
                />
                <span className="text-muted-foreground">%</span>
              </div>
            </div>
            
            <div>
              <Label htmlFor="total" className="text-sm font-medium mb-2 block">
                of
              </Label>
              <Input
                id="total"
                type="number"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                placeholder="200"
                data-testid="input-total"
              />
            </div>
            
            <Button 
              onClick={calculate} 
              className="w-full"
              data-testid="button-calculate"
            >
              Calculate
            </Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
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
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
