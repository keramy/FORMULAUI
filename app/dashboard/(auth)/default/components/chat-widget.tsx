"use client";

import * as React from "react";
import { Activity, FileText, User, Calendar, CheckCircle, Clock } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUser } from "@/contexts/user-context";

const activityLogs = [
  {
    id: 1,
    action: "Updated project scope",
    entity_type: "project",
    user: "Sarah Johnson",
    project: "Highway 101 Extension",
    timestamp: "2 hours ago",
    icon: FileText,
    color: "text-blue-600"
  },
  {
    id: 2,
    action: "Completed foundation inspection",
    entity_type: "task",
    user: "Mike Chen",
    project: "Highway 101 Extension",
    timestamp: "4 hours ago",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    id: 3,
    action: "Uploaded structural drawings",
    entity_type: "shop_drawing",
    user: "David Wilson",
    project: "Highway 101 Extension",
    timestamp: "6 hours ago",
    icon: FileText,
    color: "text-purple-600"
  },
  {
    id: 4,
    action: "Created change order",
    entity_type: "change_order",
    user: "Sarah Johnson",
    project: "Downtown Mall Plaza",
    timestamp: "8 hours ago",
    icon: FileText,
    color: "text-orange-600"
  },
  {
    id: 5,
    action: "Added punch item",
    entity_type: "punch_item",
    user: "Emily Rodriguez",
    project: "Office Tower Complex",
    timestamp: "1 day ago",
    icon: Clock,
    color: "text-red-600"
  },
  {
    id: 6,
    action: "Approved material delivery",
    entity_type: "material",
    user: "Mike Chen",
    project: "Highway 101 Extension",
    timestamp: "1 day ago",
    icon: CheckCircle,
    color: "text-green-600"
  }
];

export function ChatWidget() {
  const { currentUser } = useUser();
  const isClient = currentUser.role === 'client';

  // Filter activities based on user role
  const filteredActivities = React.useMemo(() => {
    if (isClient) {
      // For clients, only show activities from their assigned projects
      const clientProjectNames = currentUser.projects.map(p => p.name);
      return activityLogs.filter(activity => 
        clientProjectNames.includes(activity.project)
      );
    }
    return activityLogs;
  }, [isClient, currentUser.projects]);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {filteredActivities.length > 0 ? filteredActivities.map((activity) => {
            const IconComponent = activity.icon;
            return (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`flex-shrink-0 ${activity.color}`}>
                  <IconComponent className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium truncate">
                      {activity.user}
                    </p>
                    <p className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                      {activity.timestamp}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {activity.action}
                  </p>
                  <div className="mt-1">
                    <Badge variant="outline" className="text-xs">
                      {activity.project}
                    </Badge>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground">No recent activity</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
