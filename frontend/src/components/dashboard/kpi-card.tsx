"use client";

import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  color: string;
}

export function KPICard({ title, value, change, trend, icon: Icon, color }: KPICardProps) {
  return (
    <div className="bg-card rounded-xl p-6 border border-border flex items-start gap-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default">
      <div className={`p-3 rounded-lg ${color} transition-transform duration-300 group-hover:scale-110`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <p className="text-2xl font-bold mt-1 text-card-foreground">{value}</p>
        {change && (
          <p className={`text-xs mt-2 font-semibold ${
            trend === "up" ? "text-emerald-500" : trend === "down" ? "text-rose-500" : "text-muted-foreground"
          }`}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "•"} {change}
            <span className="ml-1 font-normal text-muted-foreground">from last period</span>
          </p>
        )}
      </div>
    </div>
  );
}
