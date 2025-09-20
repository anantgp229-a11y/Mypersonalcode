import { type Calculator, type Category, type InsertCalculator, type InsertCategory, type InsertCalculation, type Calculation, type CalculatorField } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Calculator methods
  getCalculator(id: string): Promise<Calculator | undefined>;
  getCalculatorBySlug(slug: string): Promise<Calculator | undefined>;
  getCalculators(): Promise<Calculator[]>;
  getCalculatorsByCategory(category: string): Promise<Calculator[]>;
  getFeaturedCalculators(limit?: number): Promise<Calculator[]>;
  getPopularCalculators(limit?: number): Promise<Calculator[]>;
  searchCalculators(query: string): Promise<Calculator[]>;
  createCalculator(calculator: InsertCalculator): Promise<Calculator>;
  incrementUsage(id: string): Promise<void>;

  // Category methods
  getCategories(): Promise<Category[]>;
  getCategory(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Calculation methods
  createCalculation(calculation: InsertCalculation): Promise<Calculation>;
  getCalculationHistory(calculatorId: string, limit?: number): Promise<Calculation[]>;
}

export class MemStorage implements IStorage {
  private calculators: Map<string, Calculator>;
  private categories: Map<string, Category>;
  private calculations: Map<string, Calculation>;

  constructor() {
    this.calculators = new Map();
    this.categories = new Map();
    this.calculations = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize categories
    const categoryData: InsertCategory[] = [
      { name: "Math", slug: "math", icon: "calculator", description: "Mathematical calculators and formulas", calculatorCount: 450, color: "blue" },
      { name: "Finance", slug: "finance", icon: "dollar-sign", description: "Financial and investment calculators", calculatorCount: 320, color: "green" },
      { name: "Health", slug: "health", icon: "heartbeat", description: "Health and fitness calculators", calculatorCount: 280, color: "red" },
      { name: "Biology", slug: "biology", icon: "dna", description: "Biology and life science calculators", calculatorCount: 250, color: "purple" },
      { name: "Chemistry", slug: "chemistry", icon: "flask", description: "Chemistry and molecular calculators", calculatorCount: 190, color: "orange" },
      { name: "Construction", slug: "construction", icon: "hard-hat", description: "Construction and engineering calculators", calculatorCount: 150, color: "yellow" },
      { name: "Statistics", slug: "statistics", icon: "chart-line", description: "Statistical analysis calculators", calculatorCount: 120, color: "indigo" },
      { name: "Other", slug: "other", icon: "cog", description: "Miscellaneous calculators", calculatorCount: 89, color: "gray" },
    ];

    categoryData.forEach(cat => {
      const category = this.createCategorySync(cat);
    });

    // Initialize calculators
    const calculatorData: InsertCalculator[] = [
      {
        name: "Percentage Calculator",
        description: "Use our free online percentage calculator for precise results. Learn how to calculate percentages or get quick answers with us.",
        category: "math",
        slug: "percentage",
        icon: "percentage",
        usageCount: 2500000,
        featured: true,
        formula: "(part / whole) * 100",
        fields: [
          { id: "percentage", label: "What is", type: "number", placeholder: "25", unit: "%", required: true },
          { id: "total", label: "of", type: "number", placeholder: "200", required: true }
        ] as CalculatorField[]
      },
      {
        name: "Loan Calculator",
        description: "Calculate your loan payments, interest rates, and total costs with our comprehensive loan calculator tool.",
        category: "finance",
        slug: "loan",
        icon: "home",
        usageCount: 1800000,
        featured: true,
        formula: "M = P * [r(1+r)^n] / [(1+r)^n - 1]",
        fields: [
          { id: "loanAmount", label: "Loan Amount", type: "number", placeholder: "250000", unit: "$", required: true },
          { id: "interestRate", label: "Annual Interest Rate", type: "number", placeholder: "3.5", unit: "%", required: true },
          { id: "loanTerm", label: "Loan Term", type: "number", placeholder: "30", unit: "years", required: true }
        ] as CalculatorField[]
      },
      {
        name: "BMI Calculator",
        description: "Calculate your Body Mass Index (BMI) to assess your health status and weight category.",
        category: "health",
        slug: "bmi",
        icon: "weight",
        usageCount: 1500000,
        featured: true,
        formula: "BMI = weight(kg) / height(m)²",
        fields: [
          { id: "weight", label: "Weight", type: "number", placeholder: "70", unit: "kg", required: true },
          { id: "height", label: "Height", type: "number", placeholder: "175", unit: "cm", required: true }
        ] as CalculatorField[]
      },
      {
        name: "Square Root Calculator",
        description: "Square root calculator helps you find the square root of any positive number.",
        category: "math",
        slug: "square-root",
        icon: "square-root-alt",
        usageCount: 1200000,
        featured: true,
        formula: "√x",
        fields: [
          { id: "number", label: "Enter a number", type: "number", placeholder: "25", required: true, min: 0 }
        ] as CalculatorField[]
      },
      {
        name: "Circumference Calculator",
        description: "Use this free circumference calculator to find the area, circumference and diameter of a circle.",
        category: "math",
        slug: "circumference",
        icon: "circle",
        usageCount: 950000,
        featured: true,
        formula: "C = 2πr or C = πd",
        fields: [
          { id: "inputType", label: "Calculate using", type: "select", options: [
            { value: "radius", label: "Radius" },
            { value: "diameter", label: "Diameter" }
          ], required: true },
          { id: "value", label: "Value", type: "number", placeholder: "5", required: true }
        ] as CalculatorField[]
      },
      {
        name: "Confidence Interval Calculator",
        description: "The confidence interval calculator finds the confidence level for your data sample.",
        category: "statistics",
        slug: "confidence-interval",
        icon: "chart-line",
        usageCount: 820000,
        featured: true,
        formula: "CI = x̄ ± (t * s/√n)",
        fields: [
          { id: "mean", label: "Sample Mean", type: "number", placeholder: "100", required: true },
          { id: "stdDev", label: "Standard Deviation", type: "number", placeholder: "15", required: true },
          { id: "sampleSize", label: "Sample Size", type: "number", placeholder: "30", required: true, min: 2 },
          { id: "confidenceLevel", label: "Confidence Level", type: "select", options: [
            { value: "90", label: "90%" },
            { value: "95", label: "95%" },
            { value: "99", label: "99%" }
          ], required: true }
        ] as CalculatorField[]
      }
    ];

    calculatorData.forEach(calc => {
      const calculator = this.createCalculatorSync(calc);
    });
  }

  private createCategorySync(category: InsertCategory): Category {
    const id = randomUUID();
    const newCategory: Category = { 
      ...category, 
      id,
      calculatorCount: category.calculatorCount ?? 0
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  private createCalculatorSync(calculator: InsertCalculator): Calculator {
    const id = randomUUID();
    const newCalculator: Calculator = { 
      ...calculator, 
      id, 
      createdAt: new Date(),
      usageCount: calculator.usageCount ?? 0,
      featured: calculator.featured ?? false,
      formula: calculator.formula ?? null
    };
    this.calculators.set(id, newCalculator);
    return newCalculator;
  }

  async getCalculator(id: string): Promise<Calculator | undefined> {
    return this.calculators.get(id);
  }

  async getCalculatorBySlug(slug: string): Promise<Calculator | undefined> {
    return Array.from(this.calculators.values()).find(calc => calc.slug === slug);
  }

  async getCalculators(): Promise<Calculator[]> {
    return Array.from(this.calculators.values());
  }

  async getCalculatorsByCategory(category: string): Promise<Calculator[]> {
    return Array.from(this.calculators.values()).filter(calc => calc.category === category);
  }

  async getFeaturedCalculators(limit: number = 6): Promise<Calculator[]> {
    return Array.from(this.calculators.values())
      .filter(calc => calc.featured)
      .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
      .slice(0, limit);
  }

  async getPopularCalculators(limit: number = 10): Promise<Calculator[]> {
    return Array.from(this.calculators.values())
      .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
      .slice(0, limit);
  }

  async searchCalculators(query: string): Promise<Calculator[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.calculators.values()).filter(calc =>
      calc.name.toLowerCase().includes(searchTerm) ||
      calc.description.toLowerCase().includes(searchTerm) ||
      calc.category.toLowerCase().includes(searchTerm)
    );
  }

  async createCalculator(calculator: InsertCalculator): Promise<Calculator> {
    return this.createCalculatorSync(calculator);
  }

  async incrementUsage(id: string): Promise<void> {
    const calculator = this.calculators.get(id);
    if (calculator) {
      calculator.usageCount = (calculator.usageCount || 0) + 1;
    }
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    return this.createCategorySync(category);
  }

  async createCalculation(calculation: InsertCalculation): Promise<Calculation> {
    const id = randomUUID();
    const newCalculation: Calculation = { ...calculation, id, timestamp: new Date() };
    this.calculations.set(id, newCalculation);
    return newCalculation;
  }

  async getCalculationHistory(calculatorId: string, limit: number = 10): Promise<Calculation[]> {
    return Array.from(this.calculations.values())
      .filter(calc => calc.calculatorId === calculatorId)
      .sort((a, b) => {
        const aTime = a.timestamp?.getTime() ?? 0;
        const bTime = b.timestamp?.getTime() ?? 0;
        return bTime - aTime;
      })
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
