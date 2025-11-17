import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import emptyStateImage from "@assets/generated_images/Empty_state_no_plans_a2917be2.png";

export default function Forecast() {
  const hasPlans = false;

  if (!hasPlans) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Profit Forecast
          </h1>
          <p className="text-muted-foreground text-lg">
            Calculate costs, yields, and expected profits
          </p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-16">
              <img src={emptyStateImage} alt="No forecasts" className="w-72 h-72 opacity-50 mb-6" />
              <h3 className="text-xl font-semibold mb-2">No profit forecasts yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-6 max-w-md">
                Create a garden plan to see detailed profit projections, cost breakdowns, 
                and ROI calculations for your crops.
              </p>
              <Button size="lg" data-testid="button-create-plan">
                Create Garden Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Profit Forecast
          </h1>
          <p className="text-muted-foreground text-lg">
            Financial projections for your garden
          </p>
        </div>
        <Button variant="outline" data-testid="button-export">
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
            <ShoppingCart className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-investment">
              $285
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Seeds, soil, supplies
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expected Revenue</CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary" data-testid="text-revenue">
              $840
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Market value of harvest
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projected Profit</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary" data-testid="text-profit">
              $555
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              195% ROI
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Break-even Date</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-breakeven">
              Jul 15
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              First harvest date
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown</CardTitle>
            <CardDescription>Investment by category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockCosts.map((cost) => (
              <div key={cost.category} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-chart-1" />
                  <span className="text-sm font-medium">{cost.category}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold" data-testid={`text-cost-${cost.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    ${cost.amount}
                  </p>
                  <p className="text-xs text-muted-foreground">{cost.percentage}%</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
            <CardDescription>Expected income by crop</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockRevenue.map((item) => (
              <div key={item.crop} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{item.crop}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold" data-testid={`text-revenue-${item.crop.toLowerCase()}`}>
                    ${item.amount}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.percentage}%</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Crop Performance Analysis</CardTitle>
          <CardDescription>Profitability comparison by crop</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockCropAnalysis.map((crop) => (
              <div key={crop.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h4 className="font-medium">{crop.name}</h4>
                    <Badge variant={crop.profitMargin > 150 ? "default" : "secondary"}>
                      {crop.profitMargin}% margin
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary" data-testid={`text-crop-profit-${crop.name.toLowerCase()}`}>
                      ${crop.profit} profit
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Investment</p>
                    <p className="font-medium">${crop.cost}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Expected Yield</p>
                    <p className="font-medium">{crop.yield}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Revenue</p>
                    <p className="font-medium">${crop.revenue}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const mockCosts = [
  { category: "Seeds", amount: 85, percentage: 30 },
  { category: "Soil & Compost", amount: 120, percentage: 42 },
  { category: "Tools & Supplies", amount: 50, percentage: 18 },
  { category: "Fertilizer", amount: 30, percentage: 10 },
];

const mockRevenue = [
  { crop: "Tomatoes", amount: 380, percentage: 45 },
  { crop: "Lettuce", amount: 210, percentage: 25 },
  { crop: "Carrots", amount: 150, percentage: 18 },
  { crop: "Peppers", amount: 100, percentage: 12 },
];

const mockCropAnalysis = [
  {
    name: "Tomatoes",
    cost: 95,
    revenue: 380,
    profit: 285,
    profitMargin: 200,
    yield: "45 lbs",
  },
  {
    name: "Lettuce",
    cost: 60,
    revenue: 210,
    profit: 150,
    profitMargin: 150,
    yield: "30 heads",
  },
  {
    name: "Carrots",
    cost: 40,
    revenue: 150,
    profit: 110,
    profitMargin: 175,
    yield: "35 lbs",
  },
  {
    name: "Peppers",
    cost: 90,
    revenue: 100,
    profit: 10,
    profitMargin: 11,
    yield: "20 lbs",
  },
];
