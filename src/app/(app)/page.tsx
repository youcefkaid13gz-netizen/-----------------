import { DateTimeCard } from '@/components/dashboard/date-time-card';
import { DailyMealCard } from '@/components/dashboard/daily-meal-card';
import { StatsGrid } from '@/components/dashboard/stats-grid';
import { DashboardCharts } from '@/components/dashboard/charts';
import { Button } from '@/components/ui/button';
import { File } from 'lucide-react';

export default function DashboardPage() {
  return (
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
  );
}
