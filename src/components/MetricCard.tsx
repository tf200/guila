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
  const gradientClasses = {
    nutrition: 'from-nutrition/10 to-orange-300/10',
    fitness: 'from-fitness/10 to-primary-glow/10',
    wellness: 'from-wellness/10 to-success/10',
    primary: 'from-primary/10 to-accent/10'
  };

  const iconClasses = {
    nutrition: 'text-nutrition bg-nutrition/10',
    fitness: 'text-fitness bg-fitness/10',
    wellness: 'text-wellness bg-wellness/10',
    primary: 'text-primary bg-primary/10'
  };

  const borderClasses = {
    nutrition: 'border-nutrition/20',
    fitness: 'border-fitness/20',
    wellness: 'border-wellness/20',
    primary: 'border-primary/20'
  };

  return (
    <Card className={cn(
      "relative overflow-hidden card-elevated group rounded-3xl tech-scan",
      borderClasses[gradient],
      className
    )}>
      {/* Subtle gradient background */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-40 transition-opacity duration-300 group-hover:opacity-60",
        gradientClasses[gradient]
      )} />
      
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn(
          "p-2 rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow",
          iconClasses[gradient]
        )}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      
      <CardContent className="relative z-10">
        <div className="flex items-end space-x-1 mb-2">
          <span className="text-2xl font-bold text-foreground transition-colors duration-200">
            {value}
          </span>
          {unit && (
            <span className="text-base text-muted-foreground pb-0.5">
              {unit}
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          {subtitle && (
            <p className="text-xs text-muted-foreground">
              {subtitle}
            </p>
          )}
          
          {trend && (
            <div className={cn(
              "text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200",
              trend.isPositive 
                ? "text-success bg-success-light" 
                : "text-destructive bg-red-50"
            )}>
              {trend.isPositive ? "↗" : "↘"} {Math.abs(trend.value)}%
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MetricCard;