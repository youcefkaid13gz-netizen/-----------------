'use client';

import { TrendingUp } from 'lucide-react';
import { Bar, BarChart, Pie, PieChart, ResponsiveContainer, Tooltip, Legend, XAxis, YAxis, CartesianGrid } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

const weeklyChartData = [
  { day: 'السبت', distributions: 110 },
  { day: 'الأحد', distributions: 145 },
  { day: 'الإثنين', distributions: 95 },
  { day: 'الثلاثاء', distributions: 130 },
  { day: 'الأربعاء', distributions: 152 },
  { day: 'الخميس', distributions: 160 },
  { day: 'الجمعة', distributions: 125 },
];

const dailyChartData = [
    { status: 'حضر', count: 125, fill: 'hsl(var(--primary))' },
    { status: 'غاب', count: 35, fill: 'hsl(var(--muted))' },
];

const chartConfig = {
  distributions: {
    label: 'توزيعات',
  },
  count: {
    label: 'العدد'
  }
};

export function DashboardCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="lg:col-span-4">
        <CardHeader>
          <CardTitle>توزيعات الأسبوع</CardTitle>
          <CardDescription>
            نظرة عامة على عدد المستفيدين يومياً خلال هذا الأسبوع.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyChartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="day"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <YAxis />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                    <Bar dataKey="distributions" fill="hsl(var(--primary))" radius={4} />
                </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>نسبة الحضور اليومية</CardTitle>
          <CardDescription>
            نسبة المستفيدين الذين استلموا وجباتهم اليوم.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 pb-0">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Tooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
                    <Pie data={dailyChartData} dataKey="count" nameKey="status" innerRadius={50} strokeWidth={5} >
                    </Pie>
                    <Legend/>
                </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
