"use client";

import Link from "next/link";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-emerald-500/20 rounded-xl">
              <Leaf className="w-6 h-6 text-emerald-400" />
            </div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              EcoTwin <span className="text-emerald-400">Logistics</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/dashboard/simulation" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Simulation
            </Link>
            <Link href="/auth" className="px-4 py-2 text-sm font-medium bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all">
              Sign In
            </Link>
            <Link href="/dashboard" className="px-4 py-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all">
              Enter Platform
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/dashboard" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white">
              Dashboard
            </Link>
            <Link href="/dashboard/simulation" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white">
              Simulation
            </Link>
            <Link href="/auth" className="block px-3 py-2 text-base font-medium text-emerald-400">
              Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
