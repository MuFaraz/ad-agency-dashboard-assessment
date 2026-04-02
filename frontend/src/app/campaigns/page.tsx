"use client";

import { useGetCampaignsQuery } from "@/store/api/campaignApi";
import { CampaignTable } from "@/components/dashboard/campaign-table";
import { CreateCampaignModal } from "@/components/dashboard/create-campaign-modal";
import { BarChart3, Plus, Search, Filter, RefreshCw } from "lucide-react";
import { useState } from "react";
import mockData from "@/data/campaigns.json";

export default function AllCampaigns() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: liveData, isLoading, refetch } = useGetCampaignsQuery({});
  const campaigns = liveData?.items || mockData.campaigns;

  return (
    <div className="max-w-[1440px] mx-auto animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <BarChart3 className="text-primary h-8 w-8" />
            All Campaigns
          </h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage and optimize all advertising efforts from a single source.</p>
        </div>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => refetch()}
             className="p-2.5 border border-border rounded-xl bg-card hover:bg-muted/50 transition-all"
           >
            <RefreshCw className={`h-4 w-4 text-muted-foreground ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
          >
            <Plus size={18} />
            New Campaign
          </button>
        </div>
      </div>

      <CreateCampaignModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <span className="text-xs font-black tracking-widest text-muted-foreground uppercase">Active Now</span>
              <p className="text-2xl font-black mt-2 text-foreground">{campaigns.filter(c => c.status === 'active').length}</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <span className="text-xs font-black tracking-widest text-muted-foreground uppercase">Paused</span>
              <p className="text-2xl font-black mt-2 text-foreground">{campaigns.filter(c => c.status === 'paused').length}</p>
          </div>
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
              <span className="text-xs font-black tracking-widest text-muted-foreground uppercase">Avg. ROAS</span>
              <p className="text-2xl font-black mt-2 text-foreground">
                {(campaigns.reduce((acc, c) => acc + c.roas, 0) / (campaigns.length || 1)).toFixed(1)}x
              </p>
          </div>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-xl">
        <CampaignTable data={campaigns} />
      </div>
    </div>
  );
}
