"use client";

import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area
} from "recharts";
import { useTheme } from "@/components/theme-provider";

interface ChartProps {
  data: any[];
}

export function PerformanceChart({ data }: ChartProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="bg-card rounded-xl border border-border p-6 mt-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-card-foreground">Performance Trend</h2>
          <p className="text-sm text-muted-foreground">30-day campaign activity overview</p>
        </div>
        <div className="flex items-center gap-3 bg-muted/50 p-1 rounded-lg">
          <button className="px-3 py-1 text-xs font-semibold rounded-md bg-card shadow-sm text-primary">Volume</button>
          <button className="px-3 py-1 text-xs font-semibold rounded-md hover:bg-muted/50 text-muted-foreground">Efficiency</button>
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1e293b" : "#e2e8f0"} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: isDark ? "#94a3b8" : "#64748b", fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: isDark ? "#94a3b8" : "#64748b", fontSize: 12 }} 
              tickFormatter={(value) => `${value > 1000 ? value / 1000 + "k" : value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: isDark ? "#0f172a" : "#ffffff", 
                borderColor: isDark ? "#1e293b" : "#e2e8f0",
                color: isDark ? "#f8fafc" : "#0f172a",
                borderRadius: "8px",
                fontSize: "12px",
                fontWeight: "600"
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="impressions" 
              stroke="#0ea5e9" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorImpressions)" 
            />
            <Area 
              type="monotone" 
              dataKey="clicks" 
              stroke="#f59e0b" 
              strokeWidth={3}
              fillOpacity={0}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
