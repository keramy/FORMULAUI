"use client";

import { generateMeta } from "@/lib/utils";


import {
  ChatWidget,
  LatestPayments,
  PaymentMethodCard,
  SubscriptionsCard,
  TeamMembersCard,
  TotalRevenueCard,
  ClientProjectStatus
} from "@/app/dashboard/(auth)/default/components";
import { useUser, canViewPrices } from "@/contexts/user-context";

export default function Page() {
  const { currentUser } = useUser();
  const canViewFinancials = canViewPrices(currentUser.role);
  const isClient = currentUser.role === 'client';
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight lg:text-2xl">Dashboard</h1>
      </div>
      <div className="gap-4 space-y-4 lg:grid lg:grid-cols-3 lg:space-y-0">
        {/* Always show project status */}
        <SubscriptionsCard />
        
        {/* Show team members for all roles */}
        <TeamMembersCard />
        
        {/* Financial data for authorized roles, or client project status */}
        {canViewFinancials ? <TotalRevenueCard /> : <ClientProjectStatus />}
        
        {/* Communication widget for non-client users only */}
        {!isClient && <ChatWidget />}
        
        {/* Change orders for non-client users only */}
        {!isClient && (
          <div className="lg:col-span-2">
            <LatestPayments />
          </div>
        )}
        
        {/* Payment methods only for financial roles */}
        {canViewFinancials && <PaymentMethodCard />}
      </div>
    </div>
  );
}
