import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Sprout, Camera, MessageSquare, CalendarDays, TrendingUp, Bell, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_garden_landscape_sunrise_703add1f.png";

export default function Landing() {
  return (
    <div className="min-h-screen">
      <div className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Sprout className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-3xl text-white">GrowthPlan</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 max-w-4xl leading-tight">
            AI-Powered Garden Planning for Maximum Growth
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
            Get personalized plant recommendations, smart schedules, and expert AI guidance. 
            Plan your perfect garden optimized for profit, sustainability, or food security.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/plans">
              <Button size="lg" variant="default" className="text-base px-8" data-testid="button-start-planning">
                Start Planning Your Garden
              </Button>
            </Link>
            <Link href="/camera">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-base px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" 
                data-testid="button-identify-plant"
              >
                Identify a Plant
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-8 justify-center text-white/90">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm">AI-Powered Recommendations</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-primary" />
              <span className="text-sm">Smart Scheduling</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-sm">Profit Optimization</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Everything You Need to Grow Successfully
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From planning to harvest, our AI assistant guides you every step of the way
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          <Card className="hover-elevate transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Camera className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Plant Identification</CardTitle>
              <CardDescription>
                Upload photos to instantly identify plants and diagnose issues with AI-powered image analysis
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>AI Garden Assistant</CardTitle>
              <CardDescription>
                Get instant answers to your gardening questions from our knowledgeable AI chatbot
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Sprout className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Smart Recommendations</CardTitle>
              <CardDescription>
                Receive personalized plant suggestions based on your location, space, and gardening goals
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <CalendarDays className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Planting Schedules</CardTitle>
              <CardDescription>
                Automated schedules showing exactly when to plant and harvest each crop for optimal yields
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Profit Forecasting</CardTitle>
              <CardDescription>
                Calculate expected costs, yields, and profits to make informed planting decisions
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover-elevate transition-all">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Care Reminders</CardTitle>
              <CardDescription>
                Never miss critical tasks with timely reminders for watering, fertilizing, and harvesting
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/plans">
            <Button size="lg" data-testid="button-get-started">
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
