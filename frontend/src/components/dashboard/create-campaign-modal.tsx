"use client";

import { useState } from "react";
import { X, Save, AlertCircle } from "lucide-react";
import { useCreateCampaignMutation } from "@/store/api/campaignApi";
import { cn } from "@/utils/cn";

interface CreateCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateCampaignModal({ isOpen, onClose }: CreateCampaignModalProps) {
  const [createCampaign, { isLoading }] = useCreateCampaignMutation();
  const [formData, setFormData] = useState({
    name: "",
    client: "",
    budget: "",
    status: "active",
  });
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    try {
      await createCampaign({
        name: formData.name,
        client: formData.client,
        budget: Number(formData.budget),
        status: formData.status,
        spend: 0,
        impressions: 0,
        clicks: 0,
        conversions: 0,
        roas: 0,
        ctr: 0,
      }).unwrap();
      onClose();
    } catch (err: any) {
      setError(err.data?.message || "Failed to create campaign. Ensure backend is running.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-xl font-black">Launch Campaign</h3>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Campaign Name</label>
            <input 
              required
              className="w-full bg-background border border-border p-3 rounded-xl outline-none focus:ring-2 focus:ring-primary/50 font-bold"
              placeholder="Summer Launch 2024"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Client</label>
            <input 
              required
              className="w-full bg-background border border-border p-3 rounded-xl outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="e.g. Lumiere Skin"
              value={formData.client}
              onChange={(e) => setFormData({...formData, client: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Budget ($)</label>
              <input 
                type="number"
                required
                className="w-full bg-background border border-border p-3 rounded-xl outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="50000"
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Status</label>
              <select 
                className="w-full bg-background border border-border p-3 rounded-xl outline-none"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-rose-500 text-xs font-bold animate-in shake duration-300">
               <AlertCircle size={14} className="shrink-0" />
               <p>{error}</p>
            </div>
          )}

          <div className="pt-2">
            <button
               type="submit"
               disabled={isLoading}
               className="w-full py-4 bg-primary text-white rounded-2xl font-black shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              <Save size={20} />
              {isLoading ? "Broadcasting..." : "Create Campaign"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
