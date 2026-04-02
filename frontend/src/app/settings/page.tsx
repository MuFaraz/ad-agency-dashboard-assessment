"use client";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        <Settings className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold text-card-foreground">Agency Settings</h1>
      <p className="text-muted-foreground mt-2 max-w-sm">Configure API keys, user permissions, and agency branding.</p>
    </div>
  );
}
