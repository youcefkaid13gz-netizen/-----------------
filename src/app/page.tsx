'use client';

import AppLayout from '@/app/(app)/layout';
import { DateTimeCard } from '@/components/dashboard/date-time-card';
import { DailyMealCard } from '@/components/dashboard/daily-meal-card';
import { StatsGrid } from '@/components/dashboard/stats-grid';
import { DashboardCharts } from '@/components/dashboard/charts';
import { Button } from '@/components/ui/button';
import { File } from 'lucide-react';

// This is the new root page, which will render the dashboard within the main app layout.
// This avoids the redirect loop caused by the previous version of this file.
export default function Home() {
  // The AppLayout component contains the authentication check.
  // It will show a loading state and redirect to /login if the user is not authenticated.
  return (
    <AppLayout>
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex items-center">
          <h1 className="text-lg font-semibold md:text-2xl">لوحة الإحصائيات</h1>
          <div className="mr-auto flex items-center gap-2">
              <Button size="sm" variant="outline" className="gap-1">
                  <File className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  طباعة التقرير
                  </span>
              </Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DailyMealCard />
          <DateTimeCard />
        </div>
        <StatsGrid />
        <DashboardCharts />
      </div>
    </AppLayout>
  );
}
