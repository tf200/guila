import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon: LucideIcon;
  gradient: "nutrition" | "fitness" | "wellness" | "primary" | "success";
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const MetricCard = ({ 
  title, 
  value, 
  unit, 
  subtitle, 
  icon: Icon, 
  gradient,
  trend 
}: MetricCardProps) => {
  const gradientClasses = {
    nutrition: "from-nutrition/20 to-orange-400/20",
    fitness: "from-fitness/20 to-blue-400/20", 
    wellness: "from-wellness/20 to-green-400/20",
    primary: "from-primary/20 to-accent/20",
    success: "from-success/20 to-green-400/20"
  };

  const iconClasses = {
    nutrition: "text-nutrition",
    fitness: "text-fitness",
    wellness: "text-wellness",
    primary: "text-primary", 
    success: "text-success"
  };

  return (
    <Card className="relative overflow-hidden border-border/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClasses[gradient]} opacity-50`} />
      <CardContent className="relative p-4">
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2 rounded-lg bg-white/20 ${iconClasses[gradient]}`}>
            <Icon size={20} />
          </div>
          {trend && (
            <div className={`text-xs px-2 py-1 rounded-full font-medium ${
              trend.isPositive 
                ? "bg-success/20 text-success" 
                : "bg-destructive/20 text-destructive"
            }`}>
              {trend.isPositive ? "+" : ""}{trend.value}%
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-end space-x-1">
            <span className="text-2xl font-bold text-foreground">{value}</span>
            {unit && (
              <span className="text-sm text-muted-foreground pb-1">{unit}</span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MetricCard;