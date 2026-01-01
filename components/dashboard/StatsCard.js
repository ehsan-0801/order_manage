'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

export default function StatsCard({ title, value, icon: Icon, trend, trendValue, className }) {
  const isPositive = trend === 'up';

  return (
    <Card className={cn('hover:shadow-lg transition-all duration-300 hover:-translate-y-1', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && (
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {trend && (
          <p className={cn(
            'text-xs mt-2',
            isPositive ? 'text-green-600' : 'text-red-600'
          )}>
            <span className="font-semibold">{isPositive ? '↑' : '↓'} {trendValue}</span>
            {' '}from last month
          </p>
        )}
      </CardContent>
    </Card>
  );
}
