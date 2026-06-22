import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Trash2, Send, ShieldAlert, ShieldCheck } from "lucide-react";
import type { PredictionResult } from "../types";

export function Analyzer() {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze");
      
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setText("");
    setResult(null);
    setError(null);
  };

  const isSpam = result?.prediction === "SPAM";

  return (
    <div id="analyzer" className="py-24 relative z-10 w-full flex flex-col items-center">
      <div className="w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">Single Email Analyzer</h2>
          <p className="text-slate-400 text-lg">Paste your email content below to instantly classify it.</p>
        </div>

        <div className="w-full rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 flex flex-col gap-6 shadow-2xl relative">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              Email Analyzer
            </h3>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-4 relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste raw email content or message headers here to start analysis..."
              className="w-full min-h-[250px] bg-black/40 border border-white/5 rounded-2xl p-6 text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all resize-none font-mono text-sm leading-relaxed"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-3">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter bg-black/40 px-2 py-1 rounded backdrop-blur-md">
                {text.length} Characters
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleClear}
              disabled={isLoading || !text}
              className="px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              Clear
            </button>
            <button
              onClick={handleAnalyze}
              disabled={isLoading || !text}
              className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              {isLoading ? "Running AI Classification..." : "Run AI Classification"}
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-center text-sm font-medium"
              >
                {error}
              </motion.div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2"
              >
                <div className={`p-6 rounded-2xl border flex flex-col items-center justify-center gap-2 ${
                  isSpam ? "bg-rose-500/10 border-rose-500/20" : "bg-emerald-500/10 border-emerald-500/20"
                }`}>
                   <div className={`text-xs uppercase font-bold tracking-widest ${isSpam ? "text-rose-400" : "text-emerald-400"}`}>Prediction</div>
                   <div className={`text-2xl font-extrabold ${isSpam ? "text-rose-100" : "text-emerald-100"}`}>
                     {isSpam ? "Likely Spam" : "Likely Safe (Ham)"}
                   </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-2">
                   <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">Confidence</div>
                   <div className="text-2xl font-extrabold text-white">{(result.confidence * 100).toFixed(1)}%</div>
                </div>
                
                <div className="col-span-1 md:col-span-2 p-6 rounded-2xl bg-white/5 border border-white/5 mt-2">
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-3">AI Reasoning</div>
                  <p className="text-slate-300 font-mono text-sm leading-relaxed">
                    {result.reason}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
