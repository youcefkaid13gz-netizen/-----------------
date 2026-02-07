'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UtensilsCrossed } from 'lucide-react';

export function DailyMealCard() {
  // Mock data, in a real app this would come from a database
  const meal = {
    name: 'كسكس بالخضار واللحم',
    ingredients: ['سميد', 'جزر', 'قرع', 'حمص', 'لحم بقري', 'بهارات'],
  };

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium">وجبة اليوم</CardTitle>
        <UtensilsCrossed className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold text-primary">{meal.name}</p>
        <div className="mt-2 flex flex-wrap gap-2">
            {meal.ingredients.map((item, index) => (
                <span key={index} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">{item}</span>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
