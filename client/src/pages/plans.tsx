import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, MapPin, Maximize2, Target, ArrowRight, ArrowLeft, Check, Sprout } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import emptyStateImage from "@assets/generated_images/Empty_state_no_plans_a2917be2.png";
import type { GardenPlan, Plant } from "@shared/schema";

type PlanStep = "location" | "space" | "goals" | "recommendations";

export default function Plans() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [currentStep, setCurrentStep] = useState<PlanStep>("location");
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    zone: "",
    gardenSize: "",
    goal: "",
  });
  const [recommendations, setRecommendations] = useState<any>(null);
  const [selectedPlants, setSelectedPlants] = useState<string[]>([]);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: plans, isLoading: plansLoading } = useQuery<GardenPlan[]>({
    queryKey: ["/api/plans"],
  });

  const createPlanMutation = useMutation({
    mutationFn: async (planData: any) => {
      return await apiRequest("POST", "/api/plans", planData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/plans"] });
      toast({
        title: "Success!",
        description: "Your garden plan has been created.",
      });
      setShowCreateForm(false);
      setCurrentStep("location");
      setFormData({ name: "", location: "", zone: "", gardenSize: "", goal: "" });
      setSelectedPlants([]);
      setLocation("/dashboard");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create plan. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getRecommendationsMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/recommendations", data);
    },
    onSuccess: (data) => {
      setRecommendations(data);
      setSelectedPlants(data.recommendations.map((p: Plant) => p.id));
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
        variant: "destructive",
      });
    },
  });

  const steps: PlanStep[] = ["location", "space", "goals", "recommendations"];
  const currentStepIndex = steps.indexOf(currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      if (steps[nextIndex] === "recommendations") {
        getRecommendationsMutation.mutate({
          location: formData.location,
          zone: formData.zone,
          gardenSize: parseInt(formData.gardenSize),
          goal: formData.goal,
        });
      }
      setCurrentStep(steps[nextIndex]);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex]);
    }
  };

  const handleCreatePlan = () => {
    createPlanMutation.mutate({
      name: formData.name || `${formData.goal} Garden`,
      location: formData.location,
      zone: formData.zone,
      gardenSize: parseInt(formData.gardenSize),
      goal: formData.goal,
      plantIds: selectedPlants,
    });
  };

  const togglePlantSelection = (plantId: string) => {
    setSelectedPlants((prev) =>
      prev.includes(plantId)
        ? prev.filter((id) => id !== plantId)
        : [...prev, plantId]
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case "location":
        return formData.location && formData.zone;
      case "space":
        return formData.gardenSize;
      case "goals":
        return formData.goal;
      case "recommendations":
        return selectedPlants.length > 0;
      default:
        return true;
    }
  };

  if (plansLoading) {
    return (
      <div className="space-y-8">
        <div>
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-6 w-96" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-4 w-48 mt-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const hasPlans = plans && plans.length > 0;

  if (!showCreateForm && !hasPlans) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
              Garden Plans
            </h1>
            <p className="text-muted-foreground text-lg">
              Create and manage your growing projects
            </p>
          </div>
          <Button onClick={() => setShowCreateForm(true)} data-testid="button-new-plan">
            <Plus className="w-4 h-4 mr-2" />
            New Plan
          </Button>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-16">
              <img src={emptyStateImage} alt="No plans" className="w-72 h-72 opacity-50 mb-6" />
              <h3 className="text-xl font-semibold mb-2">No garden plans yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-6 max-w-md">
                Create your first plan to get AI-powered plant recommendations tailored 
                to your location, space, and goals.
              </p>
              <Button onClick={() => setShowCreateForm(true)} size="lg" data-testid="button-create-plan">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          Create Garden Plan
        </h1>
        <p className="text-muted-foreground text-lg">
          Tell us about your garden and we'll recommend the best plants
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center flex-1">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full font-medium text-sm ${
                  index <= currentStepIndex ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {index < currentStepIndex ? <Check className="w-4 h-4" /> : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 rounded ${
                    index < currentStepIndex ? "bg-primary" : "bg-muted"
                  }`} />
                )}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {currentStep === "location" && <><MapPin className="w-5 h-5" /> Location Details</>}
              {currentStep === "space" && <><Maximize2 className="w-5 h-5" /> Garden Space</>}
              {currentStep === "goals" && <><Target className="w-5 h-5" /> Your Goals</>}
              {currentStep === "recommendations" && <>Plant Recommendations</>}
            </CardTitle>
            <CardDescription>
              {currentStep === "location" && "Tell us where you're gardening"}
              {currentStep === "space" && "How much space do you have?"}
              {currentStep === "goals" && "What's your primary objective?"}
              {currentStep === "recommendations" && "Based on your inputs, here are our suggestions"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentStep === "location" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Plan Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Summer Vegetables 2024"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    data-testid="input-plan-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="City, State or ZIP code"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    data-testid="input-location"
                  />
                  <p className="text-xs text-muted-foreground">
                    This helps us recommend plants suitable for your climate
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zone">Hardiness Zone</Label>
                  <Select value={formData.zone} onValueChange={(value) => setFormData({ ...formData, zone: value })}>
                    <SelectTrigger id="zone" data-testid="select-zone">
                      <SelectValue placeholder="Select your zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3a">Zone 3a</SelectItem>
                      <SelectItem value="3b">Zone 3b</SelectItem>
                      <SelectItem value="4a">Zone 4a</SelectItem>
                      <SelectItem value="4b">Zone 4b</SelectItem>
                      <SelectItem value="5a">Zone 5a</SelectItem>
                      <SelectItem value="5b">Zone 5b</SelectItem>
                      <SelectItem value="6a">Zone 6a</SelectItem>
                      <SelectItem value="6b">Zone 6b</SelectItem>
                      <SelectItem value="7a">Zone 7a</SelectItem>
                      <SelectItem value="7b">Zone 7b</SelectItem>
                      <SelectItem value="8a">Zone 8a</SelectItem>
                      <SelectItem value="8b">Zone 8b</SelectItem>
                      <SelectItem value="9a">Zone 9a</SelectItem>
                      <SelectItem value="9b">Zone 9b</SelectItem>
                      <SelectItem value="10a">Zone 10a</SelectItem>
                      <SelectItem value="10b">Zone 10b</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {currentStep === "space" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="gardenSize">Garden Size (square feet)</Label>
                  <Input
                    id="gardenSize"
                    type="number"
                    placeholder="e.g., 100"
                    value={formData.gardenSize}
                    onChange={(e) => setFormData({ ...formData, gardenSize: e.target.value })}
                    data-testid="input-garden-size"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter the total area available for planting
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <p className="text-2xl font-bold mb-1">Small</p>
                      <p className="text-sm text-muted-foreground">Under 50 sq ft</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <p className="text-2xl font-bold mb-1">Medium</p>
                      <p className="text-sm text-muted-foreground">50-200 sq ft</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <p className="text-2xl font-bold mb-1">Large</p>
                      <p className="text-sm text-muted-foreground">200-500 sq ft</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-muted/50">
                    <CardContent className="pt-6">
                      <p className="text-2xl font-bold mb-1">Commercial</p>
                      <p className="text-sm text-muted-foreground">500+ sq ft</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {currentStep === "goals" && (
              <RadioGroup value={formData.goal} onValueChange={(value) => setFormData({ ...formData, goal: value })}>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                    <RadioGroupItem value="profit" id="profit" data-testid="radio-profit" />
                    <div className="flex-1">
                      <Label htmlFor="profit" className="cursor-pointer font-medium">
                        Maximum Profit
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Optimize for high-value crops with best market returns
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                    <RadioGroupItem value="sustainability" id="sustainability" data-testid="radio-sustainability" />
                    <div className="flex-1">
                      <Label htmlFor="sustainability" className="cursor-pointer font-medium">
                        Sustainability
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Focus on organic, eco-friendly, and regenerative crops
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                    <RadioGroupItem value="food-security" id="food-security" data-testid="radio-food-security" />
                    <div className="flex-1">
                      <Label htmlFor="food-security" className="cursor-pointer font-medium">
                        Food Security
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Grow nutrient-dense, high-yielding staple crops
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 p-4 border rounded-md hover-elevate cursor-pointer">
                    <RadioGroupItem value="variety" id="variety" data-testid="radio-variety" />
                    <div className="flex-1">
                      <Label htmlFor="variety" className="cursor-pointer font-medium">
                        Variety & Fun
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Diverse mix of interesting and unique plants
                      </p>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            )}

            {currentStep === "recommendations" && (
              <div className="space-y-4">
                {getRecommendationsMutation.isPending ? (
                  <div className="text-center py-8">
                    <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                    <p className="text-muted-foreground">Analyzing your garden and generating recommendations...</p>
                  </div>
                ) : recommendations ? (
                  <>
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
                      <h4 className="font-semibold mb-2">Recommended Plants</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Based on your {formData.gardenSize} sq ft garden optimized for {formData.goal}
                      </p>
                      <div className="grid gap-2">
                        {recommendations.recommendations.map((plant: Plant) => (
                          <div
                            key={plant.id}
                            className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                              selectedPlants.includes(plant.id)
                                ? "bg-primary/10 border-primary"
                                : "hover-elevate"
                            }`}
                            onClick={() => togglePlantSelection(plant.id)}
                            data-testid={`plant-${plant.id}`}
                          >
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Sprout className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium">{plant.name}</p>
                              <p className="text-xs text-muted-foreground">{plant.daysToHarvest} days to harvest</p>
                            </div>
                            <div className="flex gap-2">
                              <Badge variant="secondary">{plant.difficulty}</Badge>
                              {selectedPlants.includes(plant.id) && (
                                <Check className="w-5 h-5 text-primary" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Estimated Cost:</span>
                          <span className="font-semibold">${recommendations.estimatedCost}</span>
                        </div>
                        <div className="flex justify-between text-sm mt-1">
                          <span className="text-muted-foreground">Expected Revenue:</span>
                          <span className="font-semibold text-primary">${recommendations.estimatedRevenue}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground text-center">
                      Select the plants you want to include (all selected by default)
                    </p>
                  </>
                ) : null}
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {currentStepIndex > 0 && (
                <Button 
                  variant="outline" 
                  onClick={handleBack} 
                  disabled={getRecommendationsMutation.isPending || createPlanMutation.isPending}
                  data-testid="button-back"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}
              {currentStepIndex < steps.length - 1 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed() || getRecommendationsMutation.isPending}
                  className="ml-auto"
                  data-testid="button-next"
                >
                  {getRecommendationsMutation.isPending ? "Loading..." : "Next"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleCreatePlan}
                  disabled={!canProceed() || createPlanMutation.isPending}
                  className="ml-auto"
                  data-testid="button-create-plan"
                >
                  {createPlanMutation.isPending ? "Creating..." : "Create Plan"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Garden Plans
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your growing projects
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} data-testid="button-new-plan">
          <Plus className="w-4 h-4 mr-2" />
          New Plan
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans?.map((plan) => (
          <Card key={plan.id} className="hover-elevate">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                {plan.location} • Zone {plan.zone}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size:</span>
                  <span className="font-medium">{plan.gardenSize} sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Plants:</span>
                  <span className="font-medium">{plan.plantIds.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Goal:</span>
                  <span className="font-medium capitalize">{plan.goal.replace("-", " ")}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
