"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Eye, EyeOff, Building2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";
import { useUser, canViewPrices } from "@/contexts/user-context";
import { Badge } from "@/components/ui/badge";

const budgetData = {
  totalBudget: 2450000,
  actualCost: 1890000,
  remainingBudget: 560000,
  activeProjects: 8
};

export function TotalRevenueCard() {
  const [isVisible, setIsVisible] = React.useState(true);
  const { currentUser } = useUser();
  
  // Check if user has permission to view financial data
  const canViewFinancials = canViewPrices(currentUser.role);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const budgetUtilization = ((budgetData.actualCost / budgetData.totalBudget) * 100).toFixed(1);

  // If user doesn't have permission, show access denied
  if (!canViewFinancials) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Total Budget
            <Badge variant="secondary" className="ml-auto">
              <Lock className="h-3 w-3 mr-1" />
              Restricted
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-24 text-muted-foreground">
            <div className="text-center">
              <Lock className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm">Financial data access restricted</p>
              <p className="text-xs">Contact admin for access</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Total Budget
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(!isVisible)}
            className="h-8 w-8 p-0"
          >
            {isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="font-display text-3xl leading-6 mb-1">
          {isVisible ? formatCurrency(budgetData.totalBudget) : "••••••••"}
        </div>
        <p className="text-muted-foreground text-xs mb-4">
          Excludes change orders • {budgetData.activeProjects} active projects
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Spent</span>
            </div>
            <span className="font-medium">
              {isVisible ? formatCurrency(budgetData.actualCost) : "••••••••"}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
              <span>Remaining</span>
            </div>
            <span className="font-medium">
              {isVisible ? formatCurrency(budgetData.remainingBudget) : "••••••••"}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${budgetUtilization}%` }}
            ></div>
          </div>
          
          <p className="text-xs text-muted-foreground text-center">
            {budgetUtilization}% utilized
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
