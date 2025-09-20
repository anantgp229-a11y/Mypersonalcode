import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { calculateLoan, type CalculationResult } from "@/lib/calculator-utils";

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState("250000");
  const [interestRate, setInterestRate] = useState("3.5");
  const [loanTerm, setLoanTerm] = useState("30");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const calculationResult = calculateLoan({ loanAmount, interestRate, loanTerm });
    setResult(calculationResult);
  };

  useEffect(() => {
    if (loanAmount && interestRate && loanTerm) {
      calculate();
    }
  }, [loanAmount, interestRate, loanTerm]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Loan Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="loanAmount" className="text-sm font-medium mb-2 block">
                Loan Amount ($)
              </Label>
              <Input
                id="loanAmount"
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                placeholder="250000"
                data-testid="input-loan-amount"
              />
            </div>
            
            <div>
              <Label htmlFor="interestRate" className="text-sm font-medium mb-2 block">
                Annual Interest Rate (%)
              </Label>
              <Input
                id="interestRate"
                type="number"
                step="0.01"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                placeholder="3.5"
                data-testid="input-interest-rate"
              />
            </div>
            
            <div>
              <Label htmlFor="loanTerm" className="text-sm font-medium mb-2 block">
                Loan Term (years)
              </Label>
              <Input
                id="loanTerm"
                type="number"
                value={loanTerm}
                onChange={(e) => setLoanTerm(e.target.value)}
                placeholder="30"
                data-testid="input-loan-term"
              />
            </div>
            
            <Button 
              onClick={calculate} 
              className="w-full"
              data-testid="button-calculate"
            >
              Calculate Payment
            </Button>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Monthly Payment</CardTitle>
          </CardHeader>
          <CardContent>
            {result && (
              <div className="space-y-4">
                <div 
                  className="text-4xl font-bold text-primary mb-4"
                  data-testid="result-value"
                >
                  ${result.value}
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
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
