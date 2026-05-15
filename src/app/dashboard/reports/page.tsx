"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Download, FileText, Calendar } from "lucide-react";
import { exportToPDF } from "@/lib/export-pdf";

export default function ReportsPage() {
  const reports = [
    { name: "Q2 ESG Operational Audit", type: "PDF", date: "May 12, 2024", size: "3.2 MB" },
    { name: "Fleet Electrification Forecast", type: "PDF", date: "April 28, 2024", size: "1.8 MB" },
    { name: "Carbon Reduction Strategy Report", type: "PDF", date: "March 15, 2024", size: "5.8 MB" },
    { name: "Sustainable Logistics Optimization Summary", type: "PDF", date: "Just now", size: "2.1 MB" },
  ];

  return (
    <div id="reports-list" className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Exports</h1>
          <p className="text-gray-400 mt-1">Download generated reports and simulation summaries.</p>
        </div>
        <button onClick={() => exportToPDF('reports-list', 'ESG_Summary_Report')} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm font-medium text-white flex items-center transition-colors">
          <Download className="w-4 h-4 mr-2" /> Export ESG Summary
        </button>
      </div>

      <GlassCard className="p-0 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="p-4 text-sm font-medium text-gray-400">Report Name</th>
              <th className="p-4 text-sm font-medium text-gray-400">Date Generated</th>
              <th className="p-4 text-sm font-medium text-gray-400">Format</th>
              <th className="p-4 text-sm font-medium text-gray-400">Size</th>
              <th className="p-4 text-sm font-medium text-gray-400 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <div className="flex items-center">
                    <FileText className="w-4 h-4 mr-3 text-emerald-400" />
                    <span className="font-medium">{report.name}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-400 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" /> {report.date}
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    report.type === 'PDF' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                  }`}>
                    {report.type}
                  </span>
                </td>
                <td className="p-4 text-gray-400">{report.size}</td>
                <td className="p-4 text-right">
                  <button onClick={() => exportToPDF('reports-list', report.name.replace(/\s+/g, '_'))} className="p-2 hover:bg-white/10 rounded-lg text-gray-300 transition-colors inline-flex">
                    <Download className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}
