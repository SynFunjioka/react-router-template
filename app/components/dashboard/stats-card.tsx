import * as React from "react";
import { Card, CardContent, CardHeader } from "~/components/ui/card";
import cls from "~/lib/cls";

export interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string | number;
  icon?: React.ReactNode;
  className?: string;
}

export const StatsCard = React.forwardRef<HTMLDivElement, StatsCardProps>(
  ({ title, value, change, icon, className }, ref) => {
    const isPositiveChange = change && typeof change === "string" 
      ? change.startsWith("+") 
      : change && typeof change === "number" 
      ? change > 0 
      : false;

    return (
      <Card ref={ref} className={className}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          {icon && (
            <div className="text-muted-foreground">
              {icon}
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          {change !== undefined && (
            <p
              className={cls(
                "text-xs mt-1",
                isPositiveChange ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
              )}
            >
              {change}
            </p>
          )}
        </CardContent>
      </Card>
    );
  }
);

StatsCard.displayName = "StatsCard";
