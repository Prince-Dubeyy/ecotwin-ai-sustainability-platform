"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, BarChart3, BrainCircuit, Leaf, ShieldCheck, Zap, Download } from "lucide-react";
import { exportToPDF } from "@/lib/export-pdf";
import { GlassCard } from "@/components/ui/glass-card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const emissionsData = [
  { month: "Jan", actual: 1200, target: 1100 },
  { month: "Feb", actual: 1150, target: 1050 },
  { month: "Mar", actual: 1000, target: 1000 },
  { month: "Apr", actual: 950, target: 950 },
  { month: "May", actual: 880, target: 900 },
  { month: "Jun", actual: 820, target: 850 },
];

const wasteData = [
  { type: "Plastic", amount: 45 },
  { type: "Paper", amount: 25 },
  { type: "Organic", amount: 15 },
  { type: "E-Waste", amount: 15 },
];

import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  return (
    <div id="dashboard-report" className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Command Center</h1>
          <p className="text-gray-400 mt-1">Real-time sustainability metrics and AI insights.</p>
        </div>
        <div className="flex space-x-3">
          <button onClick={() => exportToPDF('dashboard-report', 'Dashboard_Report')} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-medium text-white flex items-center transition-colors">
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Carbon Offset Efficiency", value: "820 kg", trend: "-12%", isPositive: true, icon: Leaf },
          { title: "ESG Compliance Status", value: "84/100", trend: "+5 pts", isPositive: true, icon: ShieldCheck },
          { title: "Logistics Energy Drift", value: "450 kWh", trend: "-8%", isPositive: true, icon: Zap },
          { title: "Fleet Sustainability Index", value: "$12,450", trend: "+15%", isPositive: true, icon: BarChart3 },
        ].map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                  <kpi.icon className="w-5 h-5 text-gray-400" />
                </div>
                <span className={`inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full ${
                  kpi.isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                }`}>
                  {kpi.isPositive ? <ArrowDown className="w-3 h-3 mr-1" /> : <ArrowUp className="w-3 h-3 mr-1" />}
                  {kpi.trend}
                </span>
              </div>
              <div>
                <h3 className="text-gray-400 text-sm font-medium">{kpi.title}</h3>
                <p className="text-3xl font-bold mt-1">{kpi.value}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-6">Emissions Trajectory (YTD)</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={emissionsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" />
                  <Area type="monotone" dataKey="target" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold mb-6">Waste Breakdown</h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={wasteData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="type" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{fill: '#ffffff05'}} contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }} />
                    <Bar dataKey="amount" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
            <GlassCard className="p-6 bg-gradient-to-br from-emerald-900/20 to-transparent border-emerald-500/20">
              <h3 className="text-lg font-bold mb-4 text-emerald-400">Green ROI Score</h3>
              <div className="flex flex-col items-center justify-center h-[180px]">
                <div className="relative flex items-center justify-center">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-800" />
                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="376.99" strokeDashoffset="75.39" className="text-emerald-500" />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-4xl font-bold">8.4</span>
                    <span className="text-xs text-gray-400">/ 10</span>
                  </div>
                </div>
                <p className="text-sm text-center text-gray-400 mt-4">High balance of sustainability and financial impact.</p>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* AI Insights Panel */}
        <div className="space-y-6">
          <GlassCard className="h-full border-teal-500/20 bg-black/40">
            <div className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-teal-500/20 rounded-lg">
                <BrainCircuit className="w-5 h-5 text-teal-400" />
              </div>
              <h3 className="text-lg font-bold">AI Insights</h3>
            </div>
            
            <div className="space-y-4">
              {[
                { type: 'alert', text: "Logistics Energy Drift detected in North Regional Hub. Efficiency down 8.4%.", time: "2h ago" },
                { type: 'insight', text: "Fleet Sustainability Index optimization available: -420t CO2 potential via Smart Routing.", time: "5h ago", link: "Simulate Scenario" },
                { type: 'warning', text: "ESG Compliance Status: Warning. Renewable adoption in Sector 7 below 2024 targets.", time: "1d ago" },
              ].map((insight, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="p-4 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden group"
                >
                  <div className={`absolute top-0 left-0 w-1 h-full ${
                    insight.type === 'alert' ? 'bg-red-500' : 
                    insight.type === 'warning' ? 'bg-yellow-500' : 'bg-teal-500'
                  }`} />
                  <p className="text-sm text-gray-300 leading-relaxed mb-2">{insight.text}</p>
                  <span className="text-xs text-gray-500">{insight.time}</span>
                  
                  {insight.type === 'insight' && (
                    <button className="mt-3 text-xs font-medium text-teal-400 hover:text-teal-300 flex items-center transition-colors">
                      Simulate Scenario <ArrowUp className="w-3 h-3 ml-1 rotate-45" />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>

            <button className="w-full mt-6 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors flex items-center justify-center text-gray-300">
              <BrainCircuit className="w-4 h-4 mr-2" />
              Ask Copilot for Analysis
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
