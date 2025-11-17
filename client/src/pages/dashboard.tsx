import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Sprout, Camera, Plus, CalendarDays, TrendingUp, Bell } from "lucide-react";
import emptyStateImage from "@assets/generated_images/Empty_state_no_plans_a2917be2.png";
import type { GardenPlan, CareReminder } from "@shared/schema";

export default function Dashboard() {
  const { data: plans, isLoading: plansLoading } = useQuery<GardenPlan[]>({
    queryKey: ["/api/plans"],
  });

  const { data: reminders, isLoading: remindersLoading } = useQuery<CareReminder[]>({
    queryKey: ["/api/reminders"],
  });

  const activePlans = plans?.length || 0;
  const upcomingTasks = reminders?.filter((r) => !r.completed).length || 0;
  const expectedProfit = 0;

  if (plansLoading || remindersLoading) {
    return (
      <div className="space-y-8">
        <div>
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-6 w-96" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-4 w-24 mb-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          Welcome to Your Garden Dashboard
        </h1>
        <p className="text-muted-foreground text-lg">
          Plan, track, and optimize your growing season
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Plans</CardTitle>
            <Sprout className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-active-plans">{activePlans}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activePlans === 0 ? "No garden plans yet" : "Active garden plans"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Tasks</CardTitle>
            <CalendarDays className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-upcoming-tasks">{upcomingTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {upcomingTasks === 0 ? "Start a plan to see tasks" : "Pending tasks"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expected Profit</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-expected-profit">${expectedProfit}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {expectedProfit === 0 ? "Create a plan to forecast" : "Projected earnings"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Care Reminders</CardTitle>
            <Bell className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-care-reminders">{upcomingTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {upcomingTasks === 0 ? "No pending reminders" : "Need your attention"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/plans">
              <Button className="w-full justify-start" variant="outline" data-testid="button-create-plan">
                <Plus className="w-4 h-4 mr-2" />
                Create New Garden Plan
              </Button>
            </Link>
            <Link href="/camera">
              <Button className="w-full justify-start" variant="outline" data-testid="button-identify-plant">
                <Camera className="w-4 h-4 mr-2" />
                Identify a Plant
              </Button>
            </Link>
            <Link href="/chat">
              <Button className="w-full justify-start" variant="outline" data-testid="button-ask-assistant">
                <Sprout className="w-4 h-4 mr-2" />
                Ask the AI Assistant
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest garden updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-8">
              <img src={emptyStateImage} alt="No activity" className="w-48 h-48 opacity-50 mb-4" />
              <p className="text-sm text-muted-foreground text-center">
                No activity yet. Create your first garden plan to get started!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Garden Plans</CardTitle>
          <CardDescription>Manage and track all your growing projects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12">
            <img src={emptyStateImage} alt="No plans" className="w-64 h-64 opacity-50 mb-6" />
            <h3 className="text-lg font-semibold mb-2">No garden plans yet</h3>
            <p className="text-sm text-muted-foreground text-center mb-6 max-w-md">
              Start planning your garden to get personalized plant recommendations, 
              schedules, and profit forecasts.
            </p>
            <Link href="/plans">
              <Button data-testid="button-create-first-plan">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Plan
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
