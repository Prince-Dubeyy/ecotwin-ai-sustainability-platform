"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, Send, User, Sparkles, AlertCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export default function CopilotPage() {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hello Prince! I'm your EcoTwin Logistics AI Copilot. I've analyzed your current sustainability metrics across the supply chain. How can I help you optimize your operations today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch response");
      }

      setMessages([...newMessages, { role: "ai", content: data.reply }]);
    } catch (err: any) {
      setError(err.message);
      // Remove the user message if it failed, or we can just show the error in the chat.
      setMessages([...newMessages, { role: "ai", content: `Error: ${err.message}. Please check your API key and connection.` }]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    "What's the impact of switching to EV?",
    "How can I improve my ESG score by 10 points?",
    "Analyze my warehouse energy consumption.",
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center">
          <BrainCircuit className="w-8 h-8 mr-3 text-teal-400" /> AI Sustainability Copilot
        </h1>
        <p className="text-gray-400 mt-1">Chat with your operational digital twin for strategic insights.</p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* Chat Area */}
        <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden border-teal-500/20 relative">
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      msg.role === "user" ? "bg-emerald-500 ml-3" : "bg-teal-500/20 text-teal-400 mr-3"
                    }`}>
                      {msg.role === "user" ? <User className="w-5 h-5 text-white" /> : <Sparkles className="w-5 h-5" />}
                    </div>
                    <div className={`p-4 rounded-2xl ${
                      msg.role === "user" 
                        ? "bg-emerald-500 text-white rounded-tr-none" 
                        : msg.content.startsWith("Error:")
                        ? "bg-red-500/10 border border-red-500/20 text-red-400 rounded-tl-none"
                        : "bg-white/5 border border-white/10 text-gray-200 rounded-tl-none prose prose-invert max-w-none"
                    }`}>
                      {/* Very basic formatting support for bold markdown from Gemini */}
                      {msg.content.split('\n').map((line, idx) => (
                        <p key={idx} className={idx > 0 ? "mt-2" : ""} dangerouslySetInnerHTML={{__html: line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}}></p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="flex">
                  <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 mr-3 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="p-4 border-t border-white/10 bg-black/20">
            {error && (
              <div className="mb-4 text-xs text-red-400 flex items-center bg-red-500/10 p-2 rounded-lg border border-red-500/20">
                <AlertCircle className="w-4 h-4 mr-2" />
                Connection Error. Check your console or API key.
              </div>
            )}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
              {suggestions.map((sug, i) => (
                <button 
                  key={i}
                  onClick={() => { setInput(sug); }}
                  disabled={isTyping}
                  className="whitespace-nowrap px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors disabled:opacity-50"
                >
                  {sug}
                </button>
              ))}
            </div>
            <form onSubmit={handleSend} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isTyping}
                placeholder="Ask about emissions, cost reduction, or ESG strategies..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-2 p-2 bg-teal-500 hover:bg-teal-600 disabled:opacity-50 disabled:hover:bg-teal-500 text-white rounded-lg transition-colors flex items-center justify-center"
              >
                {isTyping ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </form>
          </div>
        </GlassCard>

        {/* Side Panel */}
        <div className="hidden lg:flex flex-col w-80 space-y-6">
          <GlassCard className="p-5">
            <h3 className="font-bold mb-4 flex items-center text-sm">
              <AlertCircle className="w-4 h-4 mr-2 text-yellow-500" /> Active Alerts
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <span className="text-xs font-bold text-red-400 block mb-1">EMISSION THRESHOLD</span>
                <p className="text-xs text-gray-300">Logistics sector projected to exceed Q3 carbon limits by 14%.</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-5 flex-1 bg-teal-950/20 border-teal-500/20">
            <h3 className="font-bold mb-4 text-sm text-teal-400">Context Loaded</h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-center">✓ 2024 Q1-Q2 Emissions Data</li>
              <li className="flex items-center">✓ Supply Chain Vendor List</li>
              <li className="flex items-center">✓ Current Fleet Breakdown</li>
              <li className="flex items-center">✓ Energy Usage Logs (Global)</li>
              <li className="flex items-center text-teal-500/50 mt-4">✓ Gemini Real-Time Active</li>
            </ul>
          </GlassCard>
        </div>
        
      </div>
    </div>
  );
}
