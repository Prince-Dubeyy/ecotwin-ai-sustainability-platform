"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Leaf, ShieldCheck, Zap, DollarSign, Settings2, Activity, ArrowUpRight, ArrowDownRight, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { cn } from "@/lib/utils";
import { exportToPDF } from "@/lib/export-pdf";

// Baseline Assumptions for "CURRENT" state
const BASE_FLEET = 100;
const BASE_DISTANCE = 500;
const BASE_WAREHOUSE = 5;

const CURRENT_STATE = {
  transport: "Diesel",
  packaging: "Plastic",
  energy: "Coal",
  fleetSize: BASE_FLEET,
  distance: BASE_DISTANCE,
  renewables: 0,
  recycling: 20,
  warehouses: BASE_WAREHOUSE
};

export default function SimulationPage() {
  const [transport, setTransport] = useState("Diesel");
  const [packaging, setPackaging] = useState("Plastic");
  const [energy, setEnergy] = useState("Coal");
  const [fleetSize, setFleetSize] = useState(100);
  const [distance, setDistance] = useState(500);
  const [renewables, setRenewables] = useState(0);
  const [recycling, setRecycling] = useState(20);
  const [warehouses, setWarehouses] = useState(5);

  const [isSimulating, setIsSimulating] = useState(false);

  // Trigger "Simulation Active" pulse when values change
  useEffect(() => {
    setIsSimulating(true);
    const timeout = setTimeout(() => setIsSimulating(false), 800);
    return () => clearTimeout(timeout);
  }, [transport, packaging, energy, fleetSize, distance, renewables, recycling, warehouses]);

  // Calculation Engine
  const calculateMetrics = (state: any) => {
    // Base Calculations
    let co2 = (state.fleetSize * 15) + (state.distance * 0.8) + (state.warehouses * 100);
    let cost = (state.fleetSize * 300) + (state.distance * 5) + (state.warehouses * 8000);
    let waste = (state.fleetSize * 4) + (state.warehouses * 50);
    let esg = 50;
    let sustScore = 40;
    let efficiency = 60;

    // Transport Modifiers
    if (state.transport === "Hybrid") { co2 *= 0.85; cost *= 0.95; esg += 5; efficiency += 5; }
    if (state.transport === "Electric") { co2 *= 0.70; cost *= 0.85; esg += 12; efficiency += 10; }

    // Packaging Modifiers
    if (state.packaging === "Recyclable") { waste *= 0.80; cost *= 1.02; sustScore += 10; esg += 5; }
    if (state.packaging === "Biodegradable") { waste *= 0.65; cost *= 1.05; sustScore += 15; esg += 8; }

    // Energy Modifiers
    if (state.energy === "Solar" || state.energy === "Wind") { co2 *= 0.60; cost *= 0.80; esg += 15; sustScore += 10; }
    if (state.energy === "Hydro") { co2 *= 0.70; cost *= 0.85; esg += 10; sustScore += 8; }

    // Sliders Modifiers
    co2 *= (1 - (state.renewables / 100 * 0.4)); // up to 40% reduction from renewables
    esg += (state.renewables / 100 * 15);
    sustScore += (state.renewables / 100 * 15);

    waste *= (1 - (state.recycling / 100 * 0.6)); // up to 60% reduction from recycling
    sustScore += (state.recycling / 100 * 20);
    esg += (state.recycling / 100 * 10);

    efficiency -= (state.distance / 3000 * 15); // Long distance reduces efficiency
    if (state.fleetSize > 300) efficiency -= 5; // Very large fleet penalty if not managed

    let riskLevel = "Medium";
    let riskColor = "text-yellow-400";
    if (esg > 80 && sustScore > 80) { riskLevel = "Low"; riskColor = "text-emerald-400"; }
    else if (esg < 55 || sustScore < 50) { riskLevel = "High"; riskColor = "text-red-400"; }

    return {
      co2: Math.round(co2),
      cost: Math.round(cost),
      waste: Math.round(waste),
      esg: Math.min(100, Math.round(esg)),
      sustScore: Math.min(100, Math.round(sustScore)),
      efficiency: Math.min(100, Math.max(0, Math.round(efficiency))),
      riskLevel,
      riskColor
    };
  };

  const currentMetrics = useMemo(() => calculateMetrics(CURRENT_STATE), []);
  
  const proposedMetrics = useMemo(() => calculateMetrics({
    transport, packaging, energy, fleetSize, distance, renewables, recycling, warehouses
  }), [transport, packaging, energy, fleetSize, distance, renewables, recycling, warehouses]);

  const getDiff = (current: number, proposed: number, inverseGood = false) => {
    const diff = proposed - current;
    const percent = Math.round((diff / current) * 100);
    const isGood = inverseGood ? diff <= 0 : diff >= 0;
    
    if (percent === 0) return null;
    
    return (
      <span className={cn("text-xs font-bold flex items-center ml-2", isGood ? "text-emerald-400" : "text-red-400")}>
        {diff > 0 ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
        {Math.abs(percent)}%
      </span>
    );
  };

  const chartData = [
    { month: 'Current', co2: currentMetrics.co2, cost: currentMetrics.cost },
    { month: 'Month 1', co2: currentMetrics.co2 - ((currentMetrics.co2 - proposedMetrics.co2) * 0.3), cost: currentMetrics.cost - ((currentMetrics.cost - proposedMetrics.cost) * 0.3) },
    { month: 'Month 3', co2: currentMetrics.co2 - ((currentMetrics.co2 - proposedMetrics.co2) * 0.7), cost: currentMetrics.cost - ((currentMetrics.cost - proposedMetrics.cost) * 0.7) },
    { month: 'Month 6', co2: proposedMetrics.co2, cost: proposedMetrics.cost },
  ];

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  return (
    <div id="simulation-report" className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            Scenario Simulation Engine
            {isSimulating && (
              <span className="ml-4 px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full border border-emerald-500/30 flex items-center animate-pulse">
                <Activity className="w-3 h-3 mr-1" /> Simulation Active
              </span>
            )}
          </h1>
          <p className="text-gray-400 mt-1">Real-time digital twin modeling for environmental and financial outcomes.</p>
        </div>
        
        <div className="flex space-x-4">
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
            <span className="text-xs text-gray-400 block">Environmental Risk</span>
            <span className={cn("text-sm font-bold flex items-center", proposedMetrics.riskColor)}>
              <AlertTriangle className="w-4 h-4 mr-1" /> {proposedMetrics.riskLevel} Risk
            </span>
          </div>
          <button onClick={() => {
            setTransport("Diesel"); setPackaging("Plastic"); setEnergy("Coal");
            setFleetSize(BASE_FLEET); setDistance(BASE_DISTANCE); setRenewables(0); setRecycling(20); setWarehouses(BASE_WAREHOUSE);
          }} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm transition-colors">
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* INPUT PANEL */}
        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Settings2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold">Operational Parameters</h3>
            </div>

            <div className="space-y-6">
              {/* Dropdowns / Toggles */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Transport Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Diesel", "Hybrid", "Electric"].map(t => (
                      <button key={t} onClick={() => setTransport(t)}
                        className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all ${
                          transport === t ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]" : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Packaging Material</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Plastic", "Recyclable", "Biodegradable"].map(t => (
                      <button key={t} onClick={() => setPackaging(t)}
                        className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all ${
                          packaging === t ? "bg-teal-500/20 border-teal-500/50 text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.2)]" : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">Energy Source</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["Coal", "Solar", "Wind", "Hydro"].map(t => (
                      <button key={t} onClick={() => setEnergy(t)}
                        className={`py-2 px-1 text-xs font-medium rounded-lg border transition-all ${
                          energy === t ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="h-px bg-white/10 w-full" />

              {/* Sliders */}
              <div className="space-y-5">
                {[
                  { label: "Fleet Electrification %", value: renewables, setter: setRenewables, min: 0, max: 100, unit: "%" },
                  { label: "Renewable Energy Adoption %", value: recycling, setter: setRecycling, min: 0, max: 100, unit: "%" },
                  { label: "Smart Routing Optimization", value: distance, setter: setDistance, min: 50, max: 3000, unit: "km" },
                  { label: "Warehouse Efficiency Index", value: warehouses, setter: setWarehouses, min: 1, max: 20, unit: "" },
                  { label: "Active Fleet Size", value: fleetSize, setter: setFleetSize, min: 10, max: 500, unit: " units" },
                ].map((slider, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-end mb-2">
                      <label className="block text-xs font-medium text-gray-400 group-hover:text-gray-300 transition-colors uppercase tracking-wider">{slider.label}</label>
                      <span className="text-emerald-400 font-bold text-sm bg-emerald-500/10 px-2 py-0.5 rounded">{slider.value}{slider.unit}</span>
                    </div>
                    <input 
                      type="range" min={slider.min} max={slider.max} value={slider.value} 
                      onChange={(e) => slider.setter(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Smart Highlight */}
          <AnimatePresence mode="wait">
            <motion.div
              key={transport + energy}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/20"
            >
              <div className="flex items-start">
                <Zap className="w-5 h-5 text-teal-400 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-teal-100">
                  {transport === "Electric" && energy !== "Coal" 
                    ? "Excellent synergy! EV fleets powered by renewable energy compound your carbon reductions."
                    : transport === "Electric" 
                    ? "Switching to EVs reduces fleet emissions, but grid energy (Coal) still impacts total carbon."
                    : energy === "Solar" || energy === "Wind" 
                    ? "Renewable energy adoption heavily improves ESG scores and reduces warehouse emissions."
                    : "Simulate switching to Electric or Renewables to see significant ESG improvements."}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* OUTPUT PANEL */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main KPI Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Carbon (CO₂)", curr: currentMetrics.co2, prop: proposedMetrics.co2, unit: "kg", icon: Leaf, inverseGood: true },
              { label: "Est. Cost", curr: currentMetrics.cost, prop: proposedMetrics.cost, unit: "₹", icon: DollarSign, inverseGood: true, isCurrency: true },
              { label: "ESG Score", curr: currentMetrics.esg, prop: proposedMetrics.esg, unit: "", icon: ShieldCheck, inverseGood: false },
              { label: "Efficiency", curr: currentMetrics.efficiency, prop: proposedMetrics.efficiency, unit: "%", icon: Activity, inverseGood: false },
            ].map((metric, i) => (
              <GlassCard key={i} className="p-4 border-t-4 border-t-emerald-500 bg-gradient-to-b from-emerald-500/5 to-transparent">
                <div className="flex items-center text-gray-400 mb-3 text-xs uppercase tracking-wider font-medium">
                  <metric.icon className="w-4 h-4 mr-1.5" /> {metric.label}
                </div>
                <div className="flex items-end space-x-2">
                  <motion.span 
                    key={metric.prop}
                    initial={{ scale: 1.1, color: '#10b981' }}
                    animate={{ scale: 1, color: '#fff' }}
                    className="text-3xl font-bold text-white"
                  >
                    {metric.isCurrency ? '₹' : ''}{(metric.prop).toLocaleString()}{metric.unit && !metric.isCurrency ? metric.unit : ''}
                  </motion.span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-gray-500 line-through">
                    {metric.isCurrency ? '₹' : ''}{(metric.curr).toLocaleString()}{metric.unit && !metric.isCurrency ? metric.unit : ''}
                  </span>
                  {getDiff(metric.curr, metric.prop, metric.inverseGood)}
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Comparison Table & Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-6 md:col-span-2 overflow-hidden">
              <h3 className="text-lg font-bold mb-4">Detailed Scenario Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="p-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Metric</th>
                      <th className="p-3 text-xs font-medium text-gray-400 uppercase tracking-wider">Current</th>
                      <th className="p-3 text-xs font-medium text-emerald-400 uppercase tracking-wider bg-emerald-500/10 rounded-t-lg">Proposed</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { name: "CO₂ Emissions", c: `${currentMetrics.co2.toLocaleString()} kg`, p: `${proposedMetrics.co2.toLocaleString()} kg` },
                      { name: "Monthly Cost", c: `₹${currentMetrics.cost.toLocaleString()}`, p: `₹${proposedMetrics.cost.toLocaleString()}` },
                      { name: "Waste Generated", c: `${currentMetrics.waste.toLocaleString()} kg`, p: `${proposedMetrics.waste.toLocaleString()} kg` },
                      { name: "ESG Score", c: currentMetrics.esg, p: proposedMetrics.esg },
                      { name: "Sustainability Score", c: currentMetrics.sustScore, p: proposedMetrics.sustScore },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-3 font-medium text-gray-300">{row.name}</td>
                        <td className="p-3 text-gray-500">{row.c}</td>
                        <td className="p-3 text-white font-bold bg-emerald-500/5">{row.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>

            <GlassCard className="p-6 flex flex-col justify-between border-teal-500/20 bg-teal-950/10">
              <div>
                <h3 className="text-lg font-bold mb-2">Sustainability Score</h3>
                <p className="text-xs text-gray-400 mb-6">Composite metric evaluating overall green operational health.</p>
                
                <div className="relative flex justify-center items-center py-4">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/5" />
                    <motion.circle 
                      cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="6" fill="transparent" 
                      className="text-teal-400 drop-shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                      strokeDasharray="376.99" 
                      initial={{ strokeDashoffset: 376.99 }}
                      animate={{ strokeDashoffset: 376.99 - (376.99 * proposedMetrics.sustScore / 100) }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-bold text-white">{proposedMetrics.sustScore}</span>
                    <span className="text-[10px] text-teal-400 uppercase tracking-widest mt-1">/ 100</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">Waste Reduction</span>
                  <span className="font-bold text-teal-400">-{Math.round(((currentMetrics.waste - proposedMetrics.waste)/currentMetrics.waste)*100)}%</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Dynamic Chart */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-6">Projected Transition Impact (6 Months)</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="co2" name="CO₂ Emissions (kg)" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCo2)" />
                  <Area type="monotone" dataKey="cost" name="Cost (₹)" stroke="#14b8a6" strokeWidth={2} strokeDasharray="5 5" fill="url(#colorCost)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
          
          <button onClick={() => exportToPDF('simulation-report', 'Simulation_Report')} className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]">
            Save Scenario & Export Report
          </button>
        </div>

      </div>
    </div>
  );
}
