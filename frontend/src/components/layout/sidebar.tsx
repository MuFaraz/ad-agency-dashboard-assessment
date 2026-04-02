"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  Users, 
  Settings, 
  FileText, 
  LogOut,
  Bell,
  Sun,
  Moon,
  ChevronRight,
  Monitor
} from "lucide-react";
import { cn } from "@/utils/cn";
import { useTheme } from "@/components/theme-provider";
import { NotificationCenter } from "@/components/dashboard/notification-center";

const navigation = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Campaigns", href: "/campaigns", icon: Monitor },
  { name: "AI Brief Builder", href: "/brief", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="flex bg-card border-r border-border h-full flex-col w-64 transition-all duration-300 ease-in-out">
      <div className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-black tracking-tighter text-foreground">ADGOV</span>
        </div>
        <NotificationCenter />
      </div>
      
      <nav className="flex flex-1 flex-col px-4 mt-6">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex gap-x-3 rounded-xl p-3 text-sm font-bold leading-6 transition-all duration-200",
                      pathname === item.href
                        ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <item.icon className={cn("h-5 w-5 shrink-0", pathname === item.href ? "text-white" : "text-muted-foreground group-hover:text-primary transition-colors")} />
                    {item.name}
                    {pathname === item.href && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          
          <li className="mt-auto pb-6 space-y-2">
            <div className="bg-muted/30 rounded-2xl p-4 border border-border/50">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between p-2 rounded-xl text-muted-foreground hover:text-foreground transition-all hover:bg-background"
              >
                <span className="text-xs font-bold uppercase tracking-widest">{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
                {mounted && (
                  <>
                    {theme === "dark" ? <Moon className="h-4 w-4 text-indigo-400" /> : <Sun className="h-4 w-4 text-amber-500" />}
                  </>
                )}
              </button>
              
              <div className="h-px bg-border/50 my-3" />
              
              <button 
                onClick={handleSignOut}
                className="w-full group flex items-center gap-x-3 rounded-xl p-2 text-sm font-bold text-muted-foreground hover:text-rose-500 transition-all hover:bg-rose-500/5"
              >
                <LogOut className="h-5 w-5 shrink-0" />
                <span>Sign Out</span>
              </button>
            </div>
          </li>
        </ul>
      </nav>
    </div>
  );
}
