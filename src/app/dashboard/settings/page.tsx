"use client";

import { GlassCard } from "@/components/ui/glass-card";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-gray-400 mt-1">Configure your enterprise account and API preferences.</p>
      </div>

      <GlassCard className="p-6 space-y-6">
        <div>
          <h3 className="text-lg font-bold mb-4">Enterprise Profile</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Company Name</label>
              <input type="text" defaultValue="Acme Corp Logistics" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Industry</label>
              <input type="text" defaultValue="Supply Chain & Transportation" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10">
          <h3 className="text-lg font-bold mb-4">API Integrations</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Gemini API Key (Copilot)</label>
              <input type="password" placeholder="••••••••••••••••" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Supabase URL</label>
              <input type="text" placeholder="https://..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex justify-end">
          <button className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors">
            Save Changes
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
