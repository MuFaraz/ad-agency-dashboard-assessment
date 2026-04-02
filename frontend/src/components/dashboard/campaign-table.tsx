"use client";

import { useState } from "react";
import { 
  ChevronUp, 
  ChevronDown, 
  Search, 
  MoreHorizontal,
  Plus
} from "lucide-react";
import { cn } from "@/utils/cn";

interface Campaign {
  id: string;
  name: string;
  client: string;
  status: string;
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  roas: number;
}

interface CampaignTableProps {
  data: Campaign[];
}

export function CampaignTable({ data }: CampaignTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: keyof Campaign; direction: "asc" | "desc" } | null>(null);

  const filteredData = data.filter((campaign) =>
    campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
    if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
    return 0;
  });

  const requestSort = (key: keyof Campaign) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
      case "active": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
      case "paused": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
      case "ended": return "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400";
      default: return "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400";
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border mt-8 overflow-hidden">
      <div className="p-4 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-card-foreground">Active Campaigns</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
            <Plus className="h-4 w-4" />
            Create
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground border-b border-border">
            <tr>
              <th className="px-6 py-4 font-semibold cursor-pointer" onClick={() => requestSort("name")}>
                <div className="flex items-center gap-2">Name {sortConfig?.key === "name" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
              </th>
              <th className="px-6 py-4 font-semibold cursor-pointer" onClick={() => requestSort("client")}>
                <div className="flex items-center gap-2">Client {sortConfig?.key === "client" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
              </th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold cursor-pointer text-right" onClick={() => requestSort("budget")}>
                <div className="flex items-center justify-end gap-2">Budget {sortConfig?.key === "budget" && (sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}</div>
              </th>
              <th className="px-6 py-4 font-semibold text-right">Spend</th>
              <th className="px-6 py-4 font-semibold text-right">ROAS</th>
              <th className="px-6 py-4 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedData.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-muted/5 transition-colors">
                <td className="px-6 py-4 font-medium text-card-foreground">{campaign.name}</td>
                <td className="px-6 py-4 text-muted-foreground">{campaign.client}</td>
                <td className="px-6 py-4">
                  <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold capitalize", getStatusClass(campaign.status))}>
                    {campaign.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-semibold text-card-foreground">${campaign.budget.toLocaleString()}</td>
                <td className="px-6 py-4 text-right text-muted-foreground">${campaign.spend.toLocaleString()}</td>
                <td className="px-6 py-4 text-right">
                  <span className={cn("font-bold px-2 py-0.5 rounded text-xs", campaign.roas >= 4 ? "text-emerald-500 bg-emerald-500/10" : "text-amber-500 bg-amber-500/10")}>
                    {campaign.roas}x
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="p-1 hover:bg-muted rounded transition-colors">
                    <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
