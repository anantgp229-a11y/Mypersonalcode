# Overview

TheAllCalci is a comprehensive calculator web application featuring 3,747 calculators across 8 different categories (Math, Finance, Health, Biology, Chemistry, Construction, Statistics, and Other). The platform provides a modern, responsive interface built with React and TypeScript, offering users access to a wide variety of calculation tools from percentage calculators to loan calculators and BMI calculators.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing with pages for home, calculator details, categories, and search
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility and customization
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful endpoints for calculators, categories, and calculations with proper error handling
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development, designed for easy database integration
- **Development Integration**: Vite middleware integration for seamless development experience

## Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema**: Shared TypeScript schema definitions between client and server using Zod for validation
- **Database Structure**: 
  - Calculators table with metadata, fields configuration, and usage tracking
  - Categories table for organizing calculators
  - Calculations table for storing user calculation history
- **Migration System**: Drizzle Kit for database schema migrations

## Component Architecture
- **Calculator Engine**: Modular calculation functions with standardized input/output interfaces
- **Form Handling**: React Hook Form with Zod resolvers for type-safe form validation
- **UI Components**: Reusable shadcn/ui components with consistent styling and behavior
- **Responsive Design**: Mobile-first approach with adaptive layouts and touch-friendly interfaces

## External Dependencies

- **Database**: Neon Database (PostgreSQL) for production data storage
- **UI Components**: Radix UI primitives for accessible component foundations
- **Styling**: Tailwind CSS for utility-first styling approach
- **Form Management**: React Hook Form for performant form handling
- **Date Handling**: date-fns for date manipulation and formatting
- **Icons**: Lucide React for consistent iconography
- **Development Tools**: Replit-specific plugins for development environment integration