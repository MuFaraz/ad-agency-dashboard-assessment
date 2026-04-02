"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, Lock, Mail, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@adgov.com");
  const [password, setPassword] = useState("pass123");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const res = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.access_token);
        // Force reload or redirect to dashboard
        window.location.href = "/";
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Backend server not reachable on port 3001. Please ensure NestJS is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full space-y-8 bg-card p-10 rounded-3xl border border-border shadow-2xl animate-in fade-in zoom-in duration-500">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 mb-4">
            <BarChart3 className="text-white h-7 w-7" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-foreground">AdGov Agency</h2>
          <p className="text-muted-foreground mt-2 text-sm font-medium">Full Stack Assessment Login</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type="email"
                required
                className="w-full pl-11 pr-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all text-foreground"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type="password"
                required
                className="w-full pl-11 pr-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all text-foreground"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="text-rose-500 text-xs font-bold bg-rose-500/10 p-3 rounded-lg border border-rose-500/20">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isLoading ? "Authenticating..." : "Sign In"} <ArrowRight size={18} />
          </button>
          
          <div className="p-4 bg-muted/50 rounded-xl text-[10px] text-muted-foreground">
             <p className="font-bold border-b border-border mb-2 pb-1">TEST CREDENTIALS:</p>
             <p>User: admin@adgov.com</p>
             <p>Pass: pass123</p>
          </div>
        </form>
        
        <div className="text-center text-[10px] text-muted-foreground uppercase tracking-widest font-black opacity-50">
           JWT Protected Deployment
        </div>
      </div>
    </div>
  );
}
