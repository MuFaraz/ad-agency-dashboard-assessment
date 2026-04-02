"use client";

import { useState } from "react";
import { Users, Search, Plus, MoreHorizontal, Mail, ExternalLink, Filter } from "lucide-react";
import { CreateCampaignModal } from "@/components/dashboard/create-campaign-modal";
import { cn } from "@/utils/cn";

const mockClients = [
  { id: "CL-01", name: "Lumiere Skincare", industry: "Beaty & Wellness", campaigns: 5, spend: 324500, contact: "Sarah J. (Head of Marketing)" },
  { id: "CL-02", name: "Astra Travel", industry: "Tourism", campaigns: 2, spend: 120000, contact: "John D. (Director)" },
  { id: "CL-03", name: "Neo Fitness", industry: "Health", campaigns: 8, spend: 450000, contact: "Emma W. (Social Lead)" },
];

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = mockClients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-[1440px] mx-auto animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-foreground flex items-center gap-3">
             <Users className="text-primary h-8 w-8" />
             Client Portfolio
          </h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage partnerships and campaign access for agency clients.</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                    type="text" 
                    placeholder="Search clients..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/50 min-w-[250px] shadow-sm" 
                />
            </div>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-primary text-white p-2.5 rounded-xl hover:scale-105 transition-all shadow-lg shadow-primary/20"
            >
                <Plus size={20} />
            </button>
        </div>
      </div>

      <CreateCampaignModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card p-6 rounded-3xl border border-border shadow-sm group hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                <Users size={60} />
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Portfolio Size</span>
             <h4 className="text-2xl font-black mt-2 text-foreground">{mockClients.length} <span className="text-xs font-bold text-emerald-500 ml-1">+2 This month</span></h4>
          </div>
          <div className="bg-primary p-6 rounded-3xl shadow-xl shadow-primary/20 group relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-20">
                <ExternalLink size={60} className="text-white" />
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest text-white/70">Billable Assets</span>
             <h4 className="text-2xl font-black mt-2 text-white">$1.2M <span className="text-xs font-bold text-white/50 ml-1">Total TVL</span></h4>
          </div>
      </div>

      <div className="bg-card rounded-3xl border border-border shadow-2xl overflow-hidden">
          <div className="overflow-x-auto text-sm">
              <table className="w-full text-left">
                  <thead className="bg-muted/50 border-b border-border">
                      <tr>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Client ID</th>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Agency Name</th>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Industry</th>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Live Ads</th>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Total Spend</th>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Contact</th>
                          <th className="px-6 py-4 font-black tracking-widest uppercase text-[10px] text-muted-foreground">Action</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                      {filtered.map((client) => (
                          <tr key={client.id} className="hover:bg-muted/30 transition-colors group">
                               <td className="px-6 py-4 font-mono text-[11px] font-bold text-primary">{client.id}</td>
                               <td className="px-6 py-4 font-black text-foreground">{client.name}</td>
                               <td className="px-6 py-4"><span className="bg-muted px-2 py-1 rounded-md font-bold text-[11px] uppercase tracking-wider text-muted-foreground">{client.industry}</span></td>
                               <td className="px-6 py-4 font-bold">{client.campaigns}</td>
                               <td className="px-6 py-4 font-black">${client.spend.toLocaleString()}</td>
                               <td className="px-6 py-4 text-muted-foreground font-medium flex items-center gap-2">
                                   <Mail size={14} className="opacity-50" />
                                   {client.contact}
                               </td>
                               <td className="px-6 py-4">
                                   <button className="p-1 hover:bg-muted rounded-lg transition-all group-hover:scale-110">
                                       <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
                                   </button>
                               </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </div>
    </div>
  );
}
