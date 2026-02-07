'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, Soup, UserX } from 'lucide-react';

export function StatsGrid() {
  // Mock data
  const stats = {
    distributionsToday: 125,
    mealsToday: 480,
    absentToday: 35,
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            عدد التوزيعات اليوم
          </CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.distributionsToday}</div>
          <p className="text-xs text-muted-foreground">
            مستفيد استلم اليوم
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            إجمالي الوجبات الموزعة
          </CardTitle>
          <Soup className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.mealsToday}</div>
          <p className="text-xs text-muted-foreground">
            وجبة تم توزيعها اليوم
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">المستفيدون الغائبون</CardTitle>
          <UserX className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.absentToday}</div>
          <p className="text-xs text-muted-foreground">
            مستفيد لم يأت اليوم
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
