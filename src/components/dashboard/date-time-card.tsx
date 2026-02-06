'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { getHijriDate } from '@/lib/hijri';

export function DateTimeCard() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const gregorianDate = now.toLocaleDateString('ar-EG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const hijriDate = getHijriDate(now);
  const currentTime = now.toLocaleTimeString('ar-EG', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <Card>
      <CardContent className="p-4">
        <div className="text-center">
          <p className="text-2xl font-bold">{currentTime}</p>
          <p className="text-sm text-muted-foreground">{gregorianDate}</p>
          <p className="text-sm text-muted-foreground">{hijriDate}</p>
        </div>
      </CardContent>
    </Card>
  );
}
