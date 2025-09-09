import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowRight, CircleCheck, PlusCircleIcon } from "lucide-react";
import { AddReminderDialog } from "@/app/dashboard/(auth)/project-management/components/add-reminder-dialog";
import { useUser } from "@/contexts/user-context";

type Reminder = {
  id: number;
  note?: string;
  level?: string;
  type?: string;
  isCompleted: boolean;
  date?: string;
  projectId?: string;
};

// Project-specific reminders data
const projectReminders: Record<string, Reminder[]> = {
  '1': [ // Highway 101 Extension
    {
      id: 1,
      note: "Submit weekly safety inspection report",
      level: "high",
      type: "Safety Compliance",
      isCompleted: false,
      date: "Today, 16:00",
      projectId: '1'
    },
    {
      id: 2,
      note: "Schedule concrete delivery for next phase",
      level: "medium",
      type: "Materials",
      isCompleted: true,
      date: "Today, 09:00",
      projectId: '1'
    },
    {
      id: 3,
      note: "Review environmental impact assessment",
      level: "medium",
      type: "Environmental",
      isCompleted: false,
      date: "Tomorrow, 14:30",
      projectId: '1'
    }
  ],
  '2': [ // Downtown Mall Plaza
    {
      id: 4,
      note: "Client design approval meeting",
      level: "high",
      type: "Client Meeting",
      isCompleted: false,
      date: "Tomorrow, 10:00",
      projectId: '2'
    },
    {
      id: 5,
      note: "Update foundation timeline with team",
      level: "medium",
      type: "Planning",
      isCompleted: false,
      date: "Today, 15:00",
      projectId: '2'
    },
    {
      id: 6,
      note: "Review permit renewal requirements",
      level: "low",
      type: "Permits",
      isCompleted: true,
      date: "Yesterday, 11:00",
      projectId: '2'
    }
  ],
  '3': [ // Office Tower Complex
    {
      id: 7,
      note: "Coordinate with city planning department",
      level: "high",
      type: "Government Relations",
      isCompleted: false,
      date: "Today, 13:00",
      projectId: '3'
    },
    {
      id: 8,
      note: "Site survey completion review",
      level: "medium",
      type: "Survey",
      isCompleted: false,
      date: "Tomorrow, 09:30",
      projectId: '3'
    },
    {
      id: 9,
      note: "Equipment rental contract renewal",
      level: "low",
      type: "Equipment",
      isCompleted: true,
      date: "Today, 08:00",
      projectId: '3'
    }
  ]
};

export function Reminders() {
  const { currentProject } = useUser();

  if (!currentProject) return null;

  const reminders = projectReminders[currentProject.id] || projectReminders['1'];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Reminders</CardTitle>
        <CardAction>
          <AddReminderDialog />
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {reminders.map((reminder) => (
            <Card key={reminder.id}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center text-sm font-semibold capitalize">
                  <span
                    className={cn("d-inline me-2 size-2 rounded-full", {
                      "bg-gray-400": reminder.level === "low",
                      "bg-orange-400": reminder.level === "medium",
                      "bg-red-600": reminder.level === "high"
                    })}></span>{" "}
                  {reminder.level}{" "}
                  {reminder.isCompleted ? (
                    <CircleCheck className="ms-auto me-2 size-3 text-green-600" />
                  ) : (
                    <CircleCheck className="ms-auto me-2 size-3 text-gray-400" />
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <div className="text-muted-foreground text-xs">{reminder.date}</div>
                <div className="text-xs">{reminder.note}</div>
                <Badge variant="outline" className="text-xs">{reminder.type}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-4 text-end">
          <Button variant="link" className="text-muted-foreground hover:text-primary" asChild>
            <a href="#">
              View all project reminders <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
