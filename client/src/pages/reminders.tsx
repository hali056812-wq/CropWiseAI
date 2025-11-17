import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Bell, Droplet, Sprout, Scissors, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import emptyStateImage from "@assets/generated_images/Empty_state_no_plans_a2917be2.png";

const urgencyConfig = {
  high: { color: "destructive", icon: AlertCircle },
  medium: { color: "secondary", icon: Clock },
  low: { color: "secondary", icon: CheckCircle2 },
} as const;

const taskTypeIcons = {
  watering: Droplet,
  fertilizing: Sprout,
  harvesting: Scissors,
  pruning: Scissors,
  monitoring: Bell,
};

export default function Reminders() {
  const hasReminders = false;

  if (!hasReminders) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
            Care Reminders
          </h1>
          <p className="text-muted-foreground text-lg">
            Never miss important gardening tasks
          </p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center py-16">
              <img src={emptyStateImage} alt="No reminders" className="w-72 h-72 opacity-50 mb-6" />
              <h3 className="text-xl font-semibold mb-2">No reminders yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-6 max-w-md">
                Create a garden plan to automatically generate care reminders for 
                watering, fertilizing, and harvesting at optimal times.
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
            Care Reminders
          </h1>
          <p className="text-muted-foreground text-lg">
            Stay on top of your garden tasks
          </p>
        </div>
        <Button data-testid="button-add-reminder">
          <Bell className="w-4 h-4 mr-2" />
          Add Reminder
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertCircle className="w-4 h-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-overdue">
              2
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Needs immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-today">
              4
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Due today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-upcoming">
              8
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Next 7 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              Overdue Tasks
            </CardTitle>
            <CardDescription>These tasks need immediate attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockReminders
              .filter((r) => r.urgency === "high")
              .map((reminder) => (
                <ReminderCard key={reminder.id} reminder={reminder} />
              ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Today's Tasks
            </CardTitle>
            <CardDescription>Complete these tasks today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockReminders
              .filter((r) => r.urgency === "medium")
              .map((reminder) => (
                <ReminderCard key={reminder.id} reminder={reminder} />
              ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              Upcoming Tasks
            </CardTitle>
            <CardDescription>Tasks due in the next few days</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockReminders
              .filter((r) => r.urgency === "low")
              .map((reminder) => (
                <ReminderCard key={reminder.id} reminder={reminder} />
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ReminderCard({ reminder }: { reminder: any }) {
  const Icon = taskTypeIcons[reminder.taskType as keyof typeof taskTypeIcons] || Bell;
  const urgency = urgencyConfig[reminder.urgency as keyof typeof urgencyConfig];

  return (
    <div
      className="flex items-start gap-4 p-4 border rounded-lg hover-elevate"
      data-testid={`reminder-${reminder.id}`}
    >
      <Checkbox id={`reminder-${reminder.id}`} data-testid={`checkbox-${reminder.id}`} />
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h4 className="font-medium" data-testid={`text-plant-${reminder.id}`}>
                {reminder.plantName}
              </h4>
              <p className="text-sm text-muted-foreground">{reminder.description}</p>
            </div>
          </div>
          <Badge variant={urgency.color as any} className="flex-shrink-0">
            <urgency.icon className="w-3 h-3 mr-1" />
            {reminder.dueDate}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" data-testid={`button-complete-${reminder.id}`}>
            Mark Done
          </Button>
          <Button size="sm" variant="outline" data-testid={`button-snooze-${reminder.id}`}>
            Snooze
          </Button>
          <Button size="sm" variant="outline" data-testid={`button-details-${reminder.id}`}>
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}

const mockReminders = [
  {
    id: "1",
    plantName: "Tomatoes",
    taskType: "watering",
    description: "Deep watering needed - soil is dry",
    dueDate: "2 days ago",
    urgency: "high",
  },
  {
    id: "2",
    plantName: "Lettuce",
    taskType: "harvesting",
    description: "Ready to harvest - optimal size reached",
    dueDate: "Yesterday",
    urgency: "high",
  },
  {
    id: "3",
    plantName: "Tomatoes",
    taskType: "fertilizing",
    description: "Apply balanced fertilizer",
    dueDate: "Today",
    urgency: "medium",
  },
  {
    id: "4",
    plantName: "Carrots",
    taskType: "watering",
    description: "Regular watering schedule",
    dueDate: "Today",
    urgency: "medium",
  },
  {
    id: "5",
    plantName: "Peppers",
    taskType: "monitoring",
    description: "Check for pest activity",
    dueDate: "Today",
    urgency: "medium",
  },
  {
    id: "6",
    plantName: "Tomatoes",
    taskType: "pruning",
    description: "Remove lower leaves for air circulation",
    dueDate: "Today",
    urgency: "medium",
  },
  {
    id: "7",
    plantName: "Carrots",
    taskType: "watering",
    description: "Regular watering",
    dueDate: "In 2 days",
    urgency: "low",
  },
  {
    id: "8",
    plantName: "Lettuce",
    taskType: "watering",
    description: "Keep soil moist",
    dueDate: "In 3 days",
    urgency: "low",
  },
];
