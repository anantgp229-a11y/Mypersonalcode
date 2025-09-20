import { type CalculatorField } from "@shared/schema";

export interface CalculationResult {
  value: number | string;
  formula?: string;
  explanation?: string;
  unit?: string;
  additionalInfo?: string;
}

export function calculatePercentage(inputs: Record<string, any>): CalculationResult {
  const percentage = parseFloat(inputs.percentage) || 0;
  const total = parseFloat(inputs.total) || 0;
  
  const result = (percentage / 100) * total;
  
  return {
    value: result.toFixed(2),
    formula: `(${percentage} ÷ 100) × ${total} = ${result.toFixed(2)}`,
    explanation: `${percentage}% of ${total} is ${result.toFixed(2)}`,
  };
}

export function calculateLoan(inputs: Record<string, any>): CalculationResult {
  const principal = parseFloat(inputs.loanAmount) || 0;
  const annualRate = parseFloat(inputs.interestRate) || 0;
  const years = parseFloat(inputs.loanTerm) || 0;
  
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = years * 12;
  
  let monthlyPayment = 0;
  if (monthlyRate > 0) {
    monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                    (Math.pow(1 + monthlyRate, numPayments) - 1);
  } else {
    monthlyPayment = principal / numPayments;
  }
  
  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - principal;
  
  return {
    value: monthlyPayment.toFixed(2),
    unit: "$ per month",
    formula: "M = P * [r(1+r)^n] / [(1+r)^n - 1]",
    explanation: `Monthly payment: $${monthlyPayment.toFixed(2)}`,
    additionalInfo: `Total payment: $${totalPayment.toFixed(2)} | Total interest: $${totalInterest.toFixed(2)}`,
  };
}

export function calculateBMI(inputs: Record<string, any>): CalculationResult {
  const weight = parseFloat(inputs.weight) || 0;
  const height = parseFloat(inputs.height) || 0;
  
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  
  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal weight";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";
  
  return {
    value: bmi.toFixed(1),
    formula: `BMI = ${weight} / (${heightInMeters.toFixed(2)})² = ${bmi.toFixed(1)}`,
    explanation: `Your BMI is ${bmi.toFixed(1)} which is considered ${category}`,
    additionalInfo: `Weight: ${weight}kg, Height: ${height}cm`,
  };
}

export function calculateSquareRoot(inputs: Record<string, any>): CalculationResult {
  const number = parseFloat(inputs.number) || 0;
  
  if (number < 0) {
    return {
      value: "Invalid",
      explanation: "Square root of negative numbers is not defined in real numbers",
    };
  }
  
  const result = Math.sqrt(number);
  
  return {
    value: result.toFixed(6),
    formula: `√${number} = ${result.toFixed(6)}`,
    explanation: `The square root of ${number} is ${result.toFixed(6)}`,
  };
}

export function calculateCircumference(inputs: Record<string, any>): CalculationResult {
  const inputType = inputs.inputType || "radius";
  const value = parseFloat(inputs.value) || 0;
  
  let circumference: number;
  let formula: string;
  
  if (inputType === "radius") {
    circumference = 2 * Math.PI * value;
    formula = `C = 2πr = 2 × π × ${value} = ${circumference.toFixed(2)}`;
  } else {
    circumference = Math.PI * value;
    formula = `C = πd = π × ${value} = ${circumference.toFixed(2)}`;
  }
  
  const area = Math.PI * Math.pow(inputType === "radius" ? value : value / 2, 2);
  
  return {
    value: circumference.toFixed(2),
    formula,
    explanation: `Circumference: ${circumference.toFixed(2)} units`,
    additionalInfo: `Area: ${area.toFixed(2)} square units`,
  };
}

export function calculateConfidenceInterval(inputs: Record<string, any>): CalculationResult {
  const mean = parseFloat(inputs.mean) || 0;
  const stdDev = parseFloat(inputs.stdDev) || 0;
  const sampleSize = parseFloat(inputs.sampleSize) || 1;
  const confidenceLevel = parseFloat(inputs.confidenceLevel) || 95;
  
  // t-values for common confidence levels (approximation for large samples)
  const tValues: Record<number, number> = {
    90: 1.645,
    95: 1.96,
    99: 2.576,
  };
  
  const tValue = tValues[confidenceLevel] || 1.96;
  const standardError = stdDev / Math.sqrt(sampleSize);
  const marginOfError = tValue * standardError;
  
  const lowerBound = mean - marginOfError;
  const upperBound = mean + marginOfError;
  
  return {
    value: `[${lowerBound.toFixed(3)}, ${upperBound.toFixed(3)}]`,
    formula: `CI = x̄ ± (t × s/√n) = ${mean} ± (${tValue} × ${stdDev}/√${sampleSize})`,
    explanation: `${confidenceLevel}% confidence interval: [${lowerBound.toFixed(3)}, ${upperBound.toFixed(3)}]`,
    additionalInfo: `Margin of error: ±${marginOfError.toFixed(3)}`,
  };
}

export function performCalculation(calculatorSlug: string, inputs: Record<string, any>): CalculationResult {
  switch (calculatorSlug) {
    case "percentage":
      return calculatePercentage(inputs);
    case "loan":
      return calculateLoan(inputs);
    case "bmi":
      return calculateBMI(inputs);
    case "square-root":
      return calculateSquareRoot(inputs);
    case "circumference":
      return calculateCircumference(inputs);
    case "confidence-interval":
      return calculateConfidenceInterval(inputs);
    default:
      return {
        value: "Calculation not implemented",
        explanation: "This calculator is not yet implemented",
      };
  }
}

export function validateInputs(fields: CalculatorField[], inputs: Record<string, any>): string[] {
  const errors: string[] = [];
  
  fields.forEach(field => {
    const value = inputs[field.id];
    
    if (field.required && (!value || value === "")) {
      errors.push(`${field.label} is required`);
      return;
    }
    
    if (field.type === "number" && value) {
      const numValue = parseFloat(value);
      if (isNaN(numValue)) {
        errors.push(`${field.label} must be a valid number`);
        return;
      }
      
      if (field.min !== undefined && numValue < field.min) {
        errors.push(`${field.label} must be at least ${field.min}`);
      }
      
      if (field.max !== undefined && numValue > field.max) {
        errors.push(`${field.label} must be at most ${field.max}`);
      }
    }
  });
  
  return errors;
}

export function formatNumber(value: number, decimals: number = 2): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toFixed(decimals);
}
