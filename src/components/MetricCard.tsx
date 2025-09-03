import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: number | string;
  unit?: string;
  subtitle?: string;
  icon: LucideIcon;
  gradient?: 'nutrition' | 'fitness' | 'wellness' | 'primary';
  className?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  unit,
  subtitle,
  icon: Icon,
  gradient = 'primary',
  className,
  trend
}) => {
  const iconClasses = {
    nutrition: 'text-nutrition',
    fitness: 'text-fitness',
    wellness: 'text-wellness',
    primary: 'text-primary'
  };

  return (
    <Card className={cn("border border-border bg-white shadow-card hover:shadow-medium transition-all duration-200", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={cn("h-4 w-4", iconClasses[gradient])} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold text-foreground">
          {value}
          {unit && <span className="text-base text-muted-foreground ml-1">{unit}</span>}
        </div>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">
            {subtitle}
          </p>
        )}
        {trend && (
          <div className={cn("text-xs mt-2 inline-flex items-center", 
            trend.isPositive ? "text-success" : "text-destructive"
          )}>
            {trend.isPositive ? "↗" : "↘"} {Math.abs(trend.value)}%
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MetricCard;