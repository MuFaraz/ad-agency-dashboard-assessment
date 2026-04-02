import React, { useState, useMemo, useCallback, memo } from 'react';

/**
 * Section 3 - Q4: React Component Optimization
 * 
 * FIXES MADE:
 * 1. Memoized Child Components (memo): Prevents re-render if props haven't changed.
 * 2. Stable Callbacks (useCallback): Prevents child re-renders caused by new function references on every parent render.
 * 3. Memoized Expensive Calculations (useMemo): Prevents filtering/sorting logic from running during unrelated state updates.
 */

interface Campaign {
  id: string;
  name: string;
  roas: number;
}

// 1. Used memo() to create a stable pure component that only renders on prop change
const CampaignItem = memo(({ campaign, onSelect }: { campaign: Campaign, onSelect: (id: string) => void }) => {
  console.log(`Rendering CampaignItem: ${campaign.id}`); // This would previously log on EVERY parent state change
  return (
    <div 
        onClick={() => onSelect(campaign.id)}
        className="p-4 border-b hover:bg-slate-50 cursor-pointer"
    >
      <h3>{campaign.name}</h3>
      <p>ROAS: {campaign.roas}</p>
    </div>
  );
});

export const MasterDashboard = () => {
  const [items, setItems] = useState<Campaign[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [clicks, setClicks] = useState(0); // Unrelated state update causing slowness

  // 2. Used useMemo for heavy filtering/logic
  // Prevents re-filtering the list when 'clicks' changes
  const filteredItems = useMemo(() => {
    console.log("Filtering items list...");
    return items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [items, searchTerm]);

  // 3. Used useCallback for functions passed as props
  // Without this, every parent render creates a NEW handleSelect function, forcing memo components to re-render
  const handleSelect = useCallback((id: string) => {
    console.log(`Campaign selected: ${id}`);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Optimization Demo</h1>
      <input 
        type="text" 
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)} 
        placeholder="Search..."
        className="border p-2 rounded mb-8"
      />
      
      {/* Unrelated state: previously forced re-renders of the WHOLE list */}
      <button 
        onClick={() => setClicks(c => c + 1)}
        className="ml-4 bg-blue-500 text-white p-2 rounded"
      >
        Click count (no lag anymore): {clicks}
      </button>

      <div className="mt-8">
        {filteredItems.map(campaign => (
          <CampaignItem 
            key={campaign.id} 
            campaign={campaign} 
            onSelect={handleSelect} 
          />
        ))}
      </div>
    </div>
  );
};
