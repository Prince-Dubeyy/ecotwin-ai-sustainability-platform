"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  BrainCircuit, 
  FileText, 
  LayoutDashboard, 
  Leaf, 
  Settings, 
  SlidersHorizontal 
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Simulation", href: "/dashboard/simulation", icon: SlidersHorizontal },
  { name: "AI Copilot", href: "/dashboard/copilot", icon: BrainCircuit },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-col w-64 border-r border-white/10 bg-black/20 backdrop-blur-xl h-screen fixed top-0 left-0">
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <div className="p-1.5 bg-emerald-500/20 rounded-lg mr-2">
          <Leaf className="w-5 h-5 text-emerald-400" />
        </div>
        <span className="text-lg font-bold tracking-tight truncate">EcoTwin <span className="text-emerald-400">Logistics</span></span>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all",
                isActive 
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5 mr-3", isActive ? "text-emerald-400" : "text-gray-500")} />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center px-4 py-3 bg-white/5 rounded-xl border border-white/10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex shrink-0 items-center justify-center text-sm font-bold text-white mr-3">
            PD
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-white truncate">Prince Dubey</span>
            <span className="text-xs text-gray-400 truncate">Sustainability Ops</span>
          </div>
        </div>
      </div>
    </div>
  );
}
