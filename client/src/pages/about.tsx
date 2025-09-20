import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Users, Target, Heart } from "lucide-react";

export default function About() {
  const teamImages = [
    {
      title: "Team Collaboration",
      description: "Our team working together to solve complex mathematical problems and create intuitive calculator interfaces."
    },
    {
      title: "Team Adventures", 
      description: "Building strong relationships outside of work helps us collaborate better on challenging projects."
    },
    {
      title: "Problem Solving",
      description: "We love tackling escape rooms and puzzles - it keeps our problem-solving skills sharp for calculator development."
    }
  ];

  const stats = [
    { number: "3747", label: "Free Calculators", icon: "🔢" },
    { number: "12M+", label: "Monthly Users", icon: "👥" },
    { number: "50+", label: "Categories", icon: "📁" },
    { number: "15", label: "Languages", icon: "🌍" }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Precision",
      description: "Every calculation must be accurate and reliable. We thoroughly test our formulas and algorithms."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Accessibility", 
      description: "Making complex calculations simple for everyone, regardless of their mathematical background."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "User-Focused",
      description: "We design every calculator with real-world problems in mind, solving actual user needs."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" data-testid="breadcrumb">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <span className="text-foreground">About</span>
        </nav>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="about-title">
            About TheAllCalci
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="about-subtitle">
            Making every calculation-based problem trivial for anyone to solve
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6" data-testid={`stat-card-${index}`}>
              <CardContent className="pt-6">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-primary mb-2" data-testid={`stat-number-${index}`}>
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-center mb-8" data-testid="mission-title">
                Our Mission
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p data-testid="mission-paragraph-1">
                  In a surprisingly large part, our reality consists of calculable problems. Should I buy or rent? 
                  What's my ideal calorie intake? Can I afford to take this loan? How many lemonades do I need to sell to break even?
                </p>
                <p data-testid="mission-paragraph-2">
                  Often, we don't solve these problems because we lack knowledge, skills, time, or willingness to calculate. 
                  And then we make bad, uninformed decisions. TheAllCalci is here to change all that.
                </p>
                <p className="text-xl font-semibold text-primary text-center" data-testid="mission-statement">
                  We are working on technology that will make every* calculation-based problem trivial for anyone to solve.
                </p>
                <p className="text-sm text-center italic" data-testid="mission-disclaimer">
                  *within reason
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="values-title">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6" data-testid={`value-card-${index}`}>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4" data-testid={`value-title-${index}`}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`value-description-${index}`}>
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="story-title">
            Our Story
          </h2>
          <div className="space-y-6 text-muted-foreground">
            <p data-testid="story-paragraph-1">
              TheAllCalci was born from a simple observation: people make poor decisions when they can't easily 
              calculate the consequences. Whether it's financial planning, health decisions, or everyday math problems, 
              the barrier to getting accurate calculations often leads to guesswork.
            </p>
            <p data-testid="story-paragraph-2">
              What started as a hobby project creating a percentage calculator has grown into a comprehensive platform 
              with over 3,700 specialized calculators. Each calculator is designed with real-world use cases in mind, 
              tested for accuracy, and built to be intuitive for users of all mathematical backgrounds.
            </p>
            <p data-testid="story-paragraph-3">
              Today, TheAllCalci serves millions of users worldwide, from students working on homework to professionals 
              making critical business decisions. We're proud to be featured in major publications and trusted by 
              educators, researchers, and everyday problem-solvers.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8" data-testid="team-title">
            Our Team
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto" data-testid="team-description">
            We're a diverse group of mathematicians, developers, designers, and problem-solvers who share a passion 
            for making complex calculations accessible to everyone.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamImages.map((image, index) => (
              <Card key={index} className="overflow-hidden" data-testid={`team-image-${index}`}>
                <div className="bg-gray-200 h-48 flex items-center justify-center text-muted-foreground">
                  <div className="text-center p-4">
                    <div className="text-4xl mb-2">
                      {index === 0 ? "👥" : index === 1 ? "🎯" : "🧩"}
                    </div>
                    <div className="font-medium" data-testid={`team-image-title-${index}`}>
                      {image.title}
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground" data-testid={`team-image-description-${index}`}>
                    {image.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-muted rounded-lg p-8 md:p-12 text-center mb-16">
          <h2 className="text-3xl font-bold mb-6" data-testid="contact-title">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="contact-description">
            Have a suggestion for a new calculator? Found a bug? Want to collaborate? 
            We'd love to hear from you and make TheAllCalci even better.
          </p>
          <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center">
            <Button className="w-full md:w-auto" data-testid="contact-email-button">
              Send us an Email
            </Button>
            <Button variant="outline" className="w-full md:w-auto" data-testid="contact-feedback-button">
              Submit Feedback
            </Button>
          </div>
        </div>

        {/* Back Navigation */}
        <div className="text-center">
          <Link href="/">
            <Button variant="outline" data-testid="back-home-button">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted-foreground" data-testid="footer-text">
            &copy; 2024 TheAllCalci. Making calculations simple for everyone, everywhere.
          </p>
        </div>
      </footer>
    </div>
  );
}
