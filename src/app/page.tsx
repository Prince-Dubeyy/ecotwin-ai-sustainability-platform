"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Leaf, Settings, Zap, Globe, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-teal-500/20 blur-[120px] pointer-events-none" />
      
      <Navbar />

      <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mt-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-emerald-400 mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>EcoTwin Logistics AI v1.0 Live</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Predict <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Sustainability Impact</span><br />
            Before Making Capital Decisions.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Create digital twins of your logistics network. Simulate environmental and financial outcomes in real-time with an AI operating system designed for modern global supply chains.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link
              href="/dashboard/simulation"
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center group w-full sm:w-auto justify-center"
            >
              Enter Platform
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#features"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-medium transition-all w-full sm:w-auto justify-center flex"
            >
              Operational Tour
            </Link>
          </motion.div>
        </div>

        {/* Floating Cards Display */}
        <div className="relative mt-24 mb-32 h-[400px] w-full max-w-5xl mx-auto flex justify-center perspective-1000">
          <motion.div
            initial={{ opacity: 0, rotateX: 20, y: 100 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="w-full absolute"
          >
            <GlassCard glow className="p-1 md:p-8 border-white/20 bg-black/40">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Carbon Reduction", value: "-34%", trend: "down", icon: Leaf },
                  { title: "Cost Savings", value: "$1.2M", trend: "up", icon: BarChart3 },
                  { title: "ESG Score", value: "84/100", trend: "up", icon: ShieldCheck }
                ].map((stat, i) => (
                  <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-gray-400 font-medium">{stat.title}</h3>
                      <stat.icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                    <div className="mt-2 text-sm text-emerald-400 flex items-center">
                      <ArrowRight className={cn("w-4 h-4 mr-1", stat.trend === "up" ? "-rotate-45" : "rotate-45")} />
                      Optimal outcome
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Features Section */}
        <div id="features" className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Enterprise-Grade AI Sustainability</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Transform complex ESG data into actionable business intelligence using our advanced simulation engine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Real-Time Digital Twins", desc: "Instantly map your entire supply chain and logistics operations into a dynamic digital environment.", icon: Globe },
              { title: "What-If Scenarios", desc: "Test the impact of switching suppliers, transport modes, or materials before committing resources.", icon: Settings },
              { title: "AI Copilot Insights", desc: "Get autonomous recommendations to optimize both carbon footprint and financial ROI.", icon: Zap }
            ].map((feature, i) => (
              <GlassCard key={i} className="hover:-translate-y-2 transition-transform duration-300">
                <div className="p-3 bg-emerald-500/20 rounded-xl w-fit mb-6">
                  <feature.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
