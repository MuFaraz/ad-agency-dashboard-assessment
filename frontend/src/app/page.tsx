"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  MousePointer2, 
  TrendingUp, 
  Target, 
  DollarSign, 
  Zap,
  Calendar,
  ChevronDown,
  Filter,
  RefreshCw,
  Plus
} from "lucide-react";
import { KPICard } from "@/components/dashboard/kpi-card";
import { CampaignTable } from "@/components/dashboard/campaign-table";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { DateRangePicker } from "@/components/dashboard/date-range-picker";
import { CreateCampaignModal } from "@/components/dashboard/create-campaign-modal";
import { useGetCampaignsQuery } from "@/store/api/campaignApi";
import mockData from "@/data/campaigns.json";
import { cn } from "@/utils/cn";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const router = useRouter();
  
  // Connect to live API via RTK Query
  const { data: liveData, isLoading, isError, error, refetch } = useGetCampaignsQuery({});

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("token");
    
    // Only redirect if we definitely don't have a token OR we get a 401
    if (isError && (error as any)?.status === 401) {
      localStorage.removeItem("token");
      router.push("/login");
    } else if (!token && mounted) {
      router.push("/login");
    }
  }, [isError, error, router, mounted]);

  if (!mounted) return null;

  // Prefer live data if available, fallback to mock data
  const campaigns = liveData?.items || mockData.campaigns;

  const totalImpressions = campaigns.reduce((acc, c) => acc + Number(c.impressions), 0);
  const totalClicks = campaigns.reduce((acc, c) => acc + Number(c.clicks), 0);
  const totalConversions = campaigns.reduce((acc, c) => acc + Number(c.conversions), 0);
  const totalSpend = campaigns.reduce((acc, c) => acc + Number(c.spend), 0);
  const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
  const avgROAS = campaigns.length > 0 ? campaigns.reduce((acc, c) => acc + Number(c.roas), 0) / campaigns.length : 0;

  const chartData = Array.from({ length: 30 }).map((_, i) => ({
    date: `Mar ${i + 1}`,
    impressions: Math.floor(Math.random() * 50000) + 150000,
    clicks: Math.floor(Math.random() * 2000) + 4000,
  }));

  return (
    <div className="max-w-[1440px] mx-auto pb-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-bold tracking-widest text-emerald-500 uppercase">Live Intelligence</span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-foreground sm:text-4xl">Campaign Analytics</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Real-time performance across all global channels.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
             onClick={() => refetch()}
             className={cn(
                "p-2.5 border border-border rounded-xl bg-card hover:bg-muted/50 transition-all",
                isLoading && "animate-spin"
             )}
          >
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
          </button>
          <DateRangePicker />
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-white p-2.5 rounded-xl hover:scale-105 transition-transform shadow-lg shadow-primary/20"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>

      <CreateCampaignModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        <KPICard 
          title="Impressions" 
          value={totalImpressions.toLocaleString()} 
          change="+12.5%" 
          trend="up" 
          icon={Users} 
          color="bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/20" 
        />
        <KPICard 
          title="Clicks" 
          value={totalClicks.toLocaleString()} 
          change="+5.2%" 
          trend="up" 
          icon={MousePointer2} 
          color="bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-500/20" 
        />
        <KPICard 
          title="CTR" 
          value={`${avgCTR.toFixed(2)}%`} 
          change="-0.4%" 
          trend="down" 
          icon={TrendingUp} 
          color="bg-gradient-to-br from-indigo-500 to-purple-600 shadow-indigo-500/20" 
        />
        <KPICard 
          title="Conversions" 
          value={totalConversions.toLocaleString()} 
          change="+8.1%" 
          trend="up" 
          icon={Target} 
          color="bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/20" 
        />
        <KPICard 
          title="Total Spend" 
          value={`$${totalSpend.toLocaleString()}`} 
          change="+15.0%" 
          trend="up" 
          icon={DollarSign} 
          color="bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-500/20" 
        />
        <KPICard 
          title="Avg. ROAS" 
          value={`${avgROAS.toFixed(1)}x`} 
          change="+0.2x" 
          trend="up" 
          icon={Zap} 
          color="bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-violet-500/20" 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mt-10">
        <div className="xl:col-span-3">
          <PerformanceChart data={chartData} />
        </div>
        <div className="flex flex-col gap-6 mt-8">
            <div className="bg-card rounded-2xl border border-border p-6 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:scale-110 transition-transform">
                <Zap size={80} className="text-primary" />
              </div>
              <h3 className="text-lg font-black tracking-tight">AI Insight</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Lumiere Summer Launch is performing <span className="text-emerald-500 font-bold text-[13px]">22% ABOVE</span> target ROAS. 
                Recommended shift: Move 10% budget from Search to Social Reels.
              </p>
              <button className="mt-6 w-full py-2.5 bg-primary/10 text-primary rounded-xl font-bold text-xs hover:bg-primary hover:text-white transition-all">
                Execute Pivot
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-2xl p-6 text-white shadow-2xl shadow-indigo-500/40 group cursor-pointer overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black tracking-[0.2em] uppercase opacity-70">Agency Tool</span>
                    <TrendingUp size={16} className="opacity-50 group-hover:rotate-12 transition-transform" />
                </div>
                <h4 className="text-xl font-bold leading-tight">Creative Brief Builder</h4>
                <p className="text-xs mt-3 opacity-80 leading-relaxed">Generate campaign headlines and visual styles with AI in seconds.</p>
                <div className="mt-6 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    <span className="text-xs font-bold border-b border-white/30">Launch Builder</span>
                    <RefreshCw size={12} className="opacity-50" />
                </div>
            </div>
        </div>
      </div>

      <div className="mt-10">
        <CampaignTable data={campaigns || []} />
      </div>
    </div>
  );
}
