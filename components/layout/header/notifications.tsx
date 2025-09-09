"use client";

import React, { useState, useEffect } from "react";
import { 
  BellIcon, 
  ClockIcon,
  AlertTriangleIcon,
  CheckCircle2Icon,
  FileTextIcon,
  HardHatIcon,
  TruckIcon,
  CalendarIcon,
  DollarSignIcon,
  BuildingIcon,
  UsersIcon
} from "lucide-react";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { notifications, type Notification } from "./data";

const Notifications = () => {
  const isMobile = useIsMobile();
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationList, setNotificationList] = useState(notifications);

  useEffect(() => {
    const count = notificationList.filter(n => n.unread_message).length;
    setUnreadCount(count);
  }, [notificationList]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate receiving new notifications (for demo purposes)
      if (Math.random() > 0.95) { // 5% chance every 5 seconds
        const newNotification: Notification = {
          id: Date.now(),
          title: "New Task Assignment",
          role: "Project Manager",
          desc: "You have been assigned a new inspection task",
          avatar: "01.png",
          status: "online",
          unread_message: true,
          type: "alert",
          category: "task",
          projectId: "proj-001",
          projectName: "Downtown Residential Tower",
          priority: "medium",
          date: "Just now"
        };
        
        setNotificationList(prev => [newNotification, ...prev.slice(0, 9)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const markAsRead = (id: number) => {
    setNotificationList(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, unread_message: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotificationList(prev => 
      prev.map(notification => ({ ...notification, unread_message: false }))
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'safety':
        return <AlertTriangleIcon className="w-4 h-4 text-red-500" />;
      case 'completion':
        return <CheckCircle2Icon className="w-4 h-4 text-green-500" />;
      case 'document':
        return <FileTextIcon className="w-4 h-4 text-blue-500" />;
      case 'material':
        return <TruckIcon className="w-4 h-4 text-orange-500" />;
      case 'schedule':
        return <CalendarIcon className="w-4 h-4 text-purple-500" />;
      case 'rfi':
        return <HardHatIcon className="w-4 h-4 text-yellow-600" />;
      case 'alert':
        return <AlertTriangleIcon className="w-4 h-4 text-orange-500" />;
      case 'report':
        return <FileTextIcon className="w-4 h-4 text-gray-500" />;
      default:
        return <BellIcon className="w-4 h-4 text-gray-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    };
    
    return (
      <Badge className={cn("text-xs px-1.5 py-0.5", colors[priority as keyof typeof colors])}>
        {priority.toUpperCase()}
      </Badge>
    );
  };

  const filterByCategory = (category: string) => {
    if (category === 'all') return notificationList;
    return notificationList.filter(n => n.category === category);
  };

  const unreadNotifications = notificationList.filter(n => n.unread_message);
  const safetyNotifications = notificationList.filter(n => n.type === 'safety' || n.priority === 'critical');
  const actionRequired = notificationList.filter(n => n.type === 'confirm' || n.type === 'rfi');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost" className="relative">
          <BellIcon className={cn("w-5 h-5", unreadCount > 0 && "animate-pulse")} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align={isMobile ? "center" : "end"} className="w-96 p-0 mr-4">
        <DropdownMenuLabel className="bg-background dark:bg-muted sticky top-0 z-10 p-0">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">Notifications</h3>
              {unreadCount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {unreadCount} new
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-xs h-auto p-1"
                  onClick={markAllAsRead}
                >
                  Mark all read
                </Button>
              )}
              <Button variant="link" className="h-auto p-0 text-xs" size="sm" asChild>
                <Link href="/dashboard/notifications">View all</Link>
              </Button>
            </div>
          </div>
        </DropdownMenuLabel>

        <Tabs defaultValue="all" className="w-full">
          <div className="px-4 py-2 border-b">
            <TabsList className="grid w-full grid-cols-4 h-8">
              <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
              <TabsTrigger value="safety" className="text-xs">
                Safety {safetyNotifications.length > 0 && (
                  <Badge className="ml-1 bg-red-500 text-white text-xs px-1.5 py-0.5 h-auto">
                    {safetyNotifications.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="action" className="text-xs">
                Action {actionRequired.length > 0 && (
                  <Badge className="ml-1 bg-orange-500 text-white text-xs px-1.5 py-0.5 h-auto">
                    {actionRequired.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="updates" className="text-xs">Updates</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all" className="mt-0">
            <ScrollArea className="h-[400px]">
              {notificationList.map((item, key) => (
                <DropdownMenuItem
                  key={key}
                  className="group flex cursor-pointer items-start gap-3 rounded-none border-b px-4 py-3 hover:bg-muted/50"
                  onClick={() => markAsRead(item.id)}
                >
                  <div className="flex flex-1 items-start gap-3">
                    <div className="flex-shrink-0 relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`https://bundui-images.netlify.app/avatars/${item.avatar}`} />
                        <AvatarFallback className="text-xs">{item.title.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1">
                        {getNotificationIcon(item.type)}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-sm font-medium truncate">{item.title}</h4>
                        {getPriorityBadge(item.priority)}
                      </div>
                      
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                        {item.desc}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <BuildingIcon className="w-3 h-3" />
                          <span className="truncate max-w-32">{item.projectName}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <ClockIcon className="w-3 h-3" />
                          {item.date}
                        </div>
                      </div>
                      
                      {item.type === "confirm" && (
                        <div className="flex items-center gap-2 mt-2">
                          <Button size="sm" className="h-6 px-2 text-xs">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs">
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                    
                    {item.unread_message && (
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      </div>
                    )}
                  </div>
                </DropdownMenuItem>
              ))}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="safety" className="mt-0">
            <ScrollArea className="h-[400px]">
              {safetyNotifications.map((item, key) => (
                <DropdownMenuItem
                  key={key}
                  className="group flex cursor-pointer items-start gap-3 rounded-none border-b px-4 py-3 hover:bg-muted/50"
                  onClick={() => markAsRead(item.id)}
                >
                  <div className="flex flex-1 items-start gap-3">
                    <div className="flex-shrink-0 relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`https://bundui-images.netlify.app/avatars/${item.avatar}`} />
                        <AvatarFallback className="text-xs">{item.title.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1">
                        <AlertTriangleIcon className="w-4 h-4 text-red-500" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-sm font-medium truncate">{item.title}</h4>
                        {getPriorityBadge(item.priority)}
                      </div>
                      
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                        {item.desc}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <BuildingIcon className="w-3 h-3" />
                          <span className="truncate max-w-32">{item.projectName}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <ClockIcon className="w-3 h-3" />
                          {item.date}
                        </div>
                      </div>
                    </div>
                    
                    {item.unread_message && (
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                      </div>
                    )}
                  </div>
                </DropdownMenuItem>
              ))}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="action" className="mt-0">
            <ScrollArea className="h-[400px]">
              {actionRequired.map((item, key) => (
                <DropdownMenuItem
                  key={key}
                  className="group flex cursor-pointer items-start gap-3 rounded-none border-b px-4 py-3 hover:bg-muted/50"
                  onClick={() => markAsRead(item.id)}
                >
                  <div className="flex flex-1 items-start gap-3">
                    <div className="flex-shrink-0 relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`https://bundui-images.netlify.app/avatars/${item.avatar}`} />
                        <AvatarFallback className="text-xs">{item.title.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1">
                        {getNotificationIcon(item.type)}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-sm font-medium truncate">{item.title}</h4>
                        {getPriorityBadge(item.priority)}
                      </div>
                      
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                        {item.desc}
                      </p>
                      
                      {item.type === "confirm" && (
                        <div className="flex items-center gap-2 mb-2">
                          <Button size="sm" className="h-6 px-2 text-xs">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline" className="h-6 px-2 text-xs">
                            Reject
                          </Button>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <BuildingIcon className="w-3 h-3" />
                          <span className="truncate max-w-32">{item.projectName}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <ClockIcon className="w-3 h-3" />
                          {item.date}
                        </div>
                      </div>
                    </div>
                    
                    {item.unread_message && (
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      </div>
                    )}
                  </div>
                </DropdownMenuItem>
              ))}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="updates" className="mt-0">
            <ScrollArea className="h-[400px]">
              {notificationList.filter(n => n.type === 'completion' || n.type === 'document' || n.type === 'report').map((item, key) => (
                <DropdownMenuItem
                  key={key}
                  className="group flex cursor-pointer items-start gap-3 rounded-none border-b px-4 py-3 hover:bg-muted/50"
                  onClick={() => markAsRead(item.id)}
                >
                  <div className="flex flex-1 items-start gap-3">
                    <div className="flex-shrink-0 relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`https://bundui-images.netlify.app/avatars/${item.avatar}`} />
                        <AvatarFallback className="text-xs">{item.title.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -bottom-1 -right-1">
                        {getNotificationIcon(item.type)}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="text-sm font-medium truncate">{item.title}</h4>
                        {getPriorityBadge(item.priority)}
                      </div>
                      
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                        {item.desc}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <BuildingIcon className="w-3 h-3" />
                          <span className="truncate max-w-32">{item.projectName}</span>
                        </div>
                        
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <ClockIcon className="w-3 h-3" />
                          {item.date}
                        </div>
                      </div>
                    </div>
                    
                    {item.unread_message && (
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      </div>
                    )}
                  </div>
                </DropdownMenuItem>
              ))}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Notifications;