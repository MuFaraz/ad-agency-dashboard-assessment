"use client";

import { useState, useEffect } from "react";
import { Bell, AlertCircle, TrendingUp, DollarSign } from "lucide-react";
import { cn } from "@/utils/cn";
import { motion, AnimatePresence } from "framer-motion";
import { io } from "socket.io-client";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "error";
  time: string;
  isRead: boolean;
}

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "System Online",
      message: "Notification engine connected successfully.",
      type: "info",
      time: "Just now",
      isRead: false
    }
  ]);

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001");

    socket.on("connect", () => {
      console.log("Connected to notification gateway");
    });

    socket.on("notification", (newNotif: Notification) => {
      setNotifications(prev => [
        { ...newNotif, id: Date.now().toString(), time: "Just now", isRead: false },
        ...prev
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-muted/50 rounded-lg transition-colors group"
      >
        <Bell className={cn("h-6 w-6 text-muted-foreground group-hover:text-card-foreground transition-colors", isOpen && "text-primary")} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-background ring-offset-background">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-border flex justify-between items-center bg-muted/20">
                <h3 className="font-bold text-sm">Notifications</h3>
                <button 
                  onClick={markAllAsRead}
                  className="text-[10px] uppercase tracking-widest font-bold text-primary hover:text-primary/80"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={cn(
                        "p-4 border-b border-border/50 hover:bg-muted/30 transition-colors flex gap-3",
                        !notif.isRead && "bg-primary/5"
                      )}
                    >
                      <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center shrink-0",
                        notif.type === "warning" ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
                      )}>
                        {notif.type === "warning" ? <AlertCircle size={16} /> : <TrendingUp size={16} />}
                      </div>
                      <div className="space-y-1">
                        <p className={cn("text-xs font-bold", !notif.isRead ? "text-foreground" : "text-muted-foreground")}>
                          {notif.title}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {notif.message}
                        </p>
                        <p className="text-[10px] text-muted-foreground/60 font-medium">
                          {notif.time}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-muted-foreground text-sm">
                    No new notifications.
                  </div>
                )}
              </div>

              <div className="p-3 bg-muted/10 border-t border-border text-center">
                <button className="text-xs font-semibold text-muted-foreground hover:text-foreground">
                  View all alerts
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
