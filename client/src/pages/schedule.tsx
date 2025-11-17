import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarDays, Clock, Sprout, Calendar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import emptyStateImage from "@assets/generated_images/Empty_state_no_plans_a2917be2.png";

export default function Schedule() {
  const hasPlans = false;

  if (!hasPlans) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Planting Schedule
          </h1>
          <p className="text-muted-foreground text-lg">
            Automated schedules for planting and harvesting
          </p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-16">
              <img src={emptyStateImage} alt="No schedules" className="w-72 h-72 opacity-50 mb-6" />
              <h3 className="text-xl font-semibold mb-2">No planting schedules yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-6 max-w-md">
                Create a garden plan to automatically generate optimized planting 
                and harvest schedules for all your crops.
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
            Planting Schedule
          </h1>
          <p className="text-muted-foreground text-lg">
            Track planting and harvest dates for all your crops
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-download">
            Download Calendar
          </Button>
          <Button data-testid="button-add-crop">
            Add Crop
          </Button>
        </div>
      </div>

      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="timeline" data-testid="tab-timeline">Timeline</TabsTrigger>
          <TabsTrigger value="calendar" data-testid="tab-calendar">Calendar</TabsTrigger>
          <TabsTrigger value="list" data-testid="tab-list">List</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Growing Timeline</CardTitle>
              <CardDescription>Visual timeline of planting and harvest windows</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockScheduleItems.map((item) => (
                <div key={item.id} className="space-y-3 pb-4 border-b last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Sprout className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold" data-testid={`text-plant-${item.id}`}>{item.plantName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.daysToHarvest} days to harvest
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" data-testid={`badge-status-${item.id}`}>{item.status}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Planting: {item.plantingDate}</span>
                      <span className="text-muted-foreground">Harvest: {item.harvestDate}</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {item.milestones.map((milestone, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {milestone}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Calendar View</CardTitle>
              <CardDescription>See all planting and harvest dates at a glance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Calendar view coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Schedule List</CardTitle>
              <CardDescription>All crops sorted by planting date</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockScheduleItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover-elevate"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <Sprout className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">{item.plantName}</p>
                        <p className="text-sm text-muted-foreground">
                          Plant: {item.plantingDate}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{item.status}</Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        Harvest: {item.harvestDate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

const mockScheduleItems = [
  {
    id: "1",
    plantName: "Tomatoes",
    plantingDate: "Apr 15, 2024",
    harvestDate: "Jul 20, 2024",
    daysToHarvest: 75,
    progress: 60,
    status: "Growing",
    milestones: ["Germination (7d)", "Transplant (21d)", "First fruit (45d)"],
  },
  {
    id: "2",
    plantName: "Lettuce",
    plantingDate: "Mar 1, 2024",
    harvestDate: "May 15, 2024",
    daysToHarvest: 45,
    progress: 100,
    status: "Ready",
    milestones: ["Germination (5d)", "Thinning (14d)", "Harvest (45d)"],
  },
  {
    id: "3",
    plantName: "Carrots",
    plantingDate: "May 1, 2024",
    harvestDate: "Jul 15, 2024",
    daysToHarvest: 70,
    progress: 30,
    status: "Growing",
    milestones: ["Germination (10d)", "Thinning (21d)", "Harvest (70d)"],
  },
];
